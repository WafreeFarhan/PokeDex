import React from "react";

export default function Section({title, children}) {
    return (
        <section className = "space-y-4">
            <h2 className = "text-zinc-600 border-2 p-4 text-3xl font-bold">{title}</h2>
            {children}
        </section>
    )
}