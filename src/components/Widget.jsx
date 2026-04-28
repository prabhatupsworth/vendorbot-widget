// src/components/Widget.jsx
import { useState } from "react";
import Form from "./Form";
import Test from "./Test";

export default function Widget({ projectId, apiUrl, token }) {
    const [open, setOpen] = useState(false);

    return (
        // <div className="widget-container">
        //     {open && (
        //         <div className="widget-box">
        //             <div className="widget-title">Contact Us</div>
        //             <Form projectId={projectId} apiUrl={apiUrl} token={token} />
        //             <Test />
        //         </div>
        //     )}

        //     <button
        //         className="widget-toggle"
        //         onClick={() => setOpen(!open)}
        //     >
        //         {open ? "Close" : "Contact"}
        //     </button>
        // </div>
        <Test />
    );
}