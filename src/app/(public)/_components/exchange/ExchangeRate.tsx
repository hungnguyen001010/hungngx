"use client";

import { useEffect, useState } from "react";
import "./exchange.css";

export default function ExchangeRate() {
    const [data, setData] = useState<any>(null);
    const [err, setErr] = useState("");

    useEffect(() => {
        fetch("/api/exchange", { cache: "no-store" })
            .then(r => r.json())
            .then(j => {
                if (!j.ok) throw new Error(j.message);
                setData(j);
            })
            .catch(e => setErr(e.message));
    }, []);

    if (err) return <div />;
    if (!data) return <div>Đang tải…</div>;

    return (
        <div className="exchange-scope">
            <div dangerouslySetInnerHTML={{ __html: data.html }} />
        </div>
    );
}
