import { useState } from "react";
import "./Lottery.css";
import { generateTicket, sum } from "./helper";

export default function Lottery() {
    let [ticket, setTicket] = useState([generateTicket(3)]);
    let isWinningTicket = sum[ticket] === 15;
return(
<div>
    <h1>Lottery game</h1>
    <div className="ticket">
        <span>{ticket[0]}</span>
        <span>{ticket[1]}</span>
        <span>{ticket[2]}</span>
    </div>
    <h3>{isWinningTicket ? "You Win!" : "Try Again"}</h3>
</div>
);
}