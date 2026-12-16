"use client";export default function ErrorPage({reset}:{reset:()=>void}){return <section className="section"><h1>System interruption</h1><button onClick={reset}>Retry</button></section>}
