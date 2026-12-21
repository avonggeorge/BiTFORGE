"""Optional developer regression check; requires Linux Mesa EGL/GLES libraries."""
import ctypes as C
import os
import re
from pathlib import Path

os.environ.setdefault("EGL_PLATFORM", "surfaceless")
egl, gl = C.CDLL("libEGL.so.1"), C.CDLL("libGLESv2.so.2")
P, I, U, F = C.c_void_p, C.c_int, C.c_uint, C.c_float
def bind(lib, name, result, *args):
    f = getattr(lib, name)
    f.restype, f.argtypes = result, args
    return f

def ints(*values):
    return (I * len(values))(*values)

display = bind(egl,"eglGetDisplay",P,P)(None)
major, minor = I(), I()
assert bind(egl,"eglInitialize",U,P,P,P)(display,C.byref(major),C.byref(minor))
assert bind(egl,"eglBindAPI",U,U)(0x30A0)
config, count = P(), I()
assert bind(egl,"eglChooseConfig",U,P,P,P,I,P)(display,ints(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038),C.byref(config),1,C.byref(count))
assert count.value
size = 256
surface = bind(egl,"eglCreatePbufferSurface",P,P,P,P)(display,config,ints(0x3057,size,0x3056,size,0x3038))
context = bind(egl,"eglCreateContext",P,P,P,P,P)(display,config,None,ints(0x3098,3,0x3038))
assert surface and context and bind(egl,"eglMakeCurrent",U,P,P,P,P)(display,surface,surface,context)
source = Path(__file__).resolve().parents[1] / "src/three/studio/InvitationScene.tsx"
fragment = re.search(r'const HALO_FRAGMENT=`(.*?)`;',source.read_text(),re.S)[1]
vertex = """#version 300 es
precision highp float;
out vec2 vUv;
void main(){
vec2 corners[4]=vec2[4](vec2(-1,-1),vec2(1,-1),vec2(-1,1),vec2(1,1));
vec2 v=corners[gl_VertexID];vUv=v*.5+.5;gl_Position=vec4(v,0,1);
}"""
prefix = """#version 300 es
precision highp float;
#define varying in
out vec4 fragColor;
#define gl_FragColor fragColor
"""
def compile_shader(kind, src):
    shader = bind(gl,"glCreateShader",U,U)(kind)
    data = C.c_char_p(src.encode())
    bind(gl,"glShaderSource",None,U,I,P,P)(shader,1,C.byref(data),None)
    bind(gl,"glCompileShader",None,U)(shader)
    status = I()
    bind(gl,"glGetShaderiv",None,U,U,P)(shader,0x8B81,C.byref(status))
    if not status.value:
        log = C.create_string_buffer(4096)
        bind(gl,"glGetShaderInfoLog",None,U,I,P,P)(shader,4096,None,log)
        raise RuntimeError(log.value.decode())
    return shader

def render(frag):
    program = bind(gl,"glCreateProgram",U)()
    for kind, src in ((0x8B31,vertex),(0x8B30,prefix+frag)):
        bind(gl,"glAttachShader",None,U,U)(program,compile_shader(kind,src))
    bind(gl,"glLinkProgram",None,U)(program)
    status = I()
    bind(gl,"glGetProgramiv",None,U,U,P)(program,0x8B82,C.byref(status))
    assert status.value, "Shader program did not link"
    bind(gl,"glUseProgram",None,U)(program)
    bind(gl,"glUniform1f",None,I,F)(bind(gl,"glGetUniformLocation",I,U,C.c_char_p)(program,b"uPower"),1)
    bind(gl,"glViewport",None,I,I,I,I)(0,0,size,size)
    bind(gl,"glDrawArrays",None,U,I,I)(0x0005,0,4)
    data = (C.c_ubyte*(size*size*4))()
    bind(gl,"glReadPixels",None,I,I,I,I,U,U,P)(0,0,size,size,0x1908,0x1401,data)
    assert bind(gl,"glGetError",U)() == 0
    return data

def seam(data):
    return max(abs(data[(127*size+x)*4+c]-data[(128*size+x)*4+c])
               for x in range(25,56) for c in range(4))

assert "atan(" not in fragment
data = render(fragment)
assert max(data[(127*size+x)*4+3] for x in range(25,56)) > 30
after = seam(data)
assert after <= 3, f"Unexpected halo discontinuity: {after}"
# Reproduce the original discontinuous angular blend as a control.
old = fragment.replace("vec2 dir=p/max(r,.0001);","float a=atan(p.y,p.x);")
old = re.sub(r"float violet=.*?vec3 c=mix\(mix\(cyan,purple,violet\),gold,warm\);",
             "vec3 c=mix(cyan,purple,.5+.5*sin(a*1.65+1.));c=mix(c,gold,pow(max(0.,cos(a+1.02)),7.)*.6);",old,flags=re.S)
before = seam(render(old))
assert before > 12, "Original seam should be detectable by this test"
print(f"Halo GLES pixel test: old seam {before}/255, new seam {after}/255. PASS.")
