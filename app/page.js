import React, { useState, useEffect } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input"; import { Textarea } from "@/components/ui/textarea"; import { Checkbox } from "@/components/ui/checkbox"; import { motion } from "framer-motion"; import { Plus } from "lucide-react";

export default function TradingJournalApp() { const defaultChecklist = [ "Does it take SSL or SSH?", "Is it on range or consolidation?", "First HL or LH after MSS?", "Clear probability direction?", "Two setups at same time?", "Two way market?", "Aligned with HTF?", "Rally market?", "Correct timeframe confirmation?" ];

const [checklist, setChecklist] = useState( JSON.parse(localStorage.getItem("checklist")) || defaultChecklist.map((q) => ({ text: q, yes: false, no: false })) );

const [journal, setJournal] = useState( JSON.parse(localStorage.getItem("journal")) || [] );

const [form, setForm] = useState({ pair: "", direction: "", risk: "", rr: "", result: "", pnl: "", notes: "" });

useEffect(() => { localStorage.setItem("checklist", JSON.stringify(checklist)); }, [checklist]);

useEffect(() => { localStorage.setItem("journal", JSON.stringify(journal)); }, [journal]);

const handleChecklist = (index, type) => { const updated = [...checklist]; updated[index][type] = !updated[index][type]; if (type === "yes") updated[index].no = false; if (type === "no") updated[index].yes = false; setChecklist(updated); };

const addTrade = () => { if (!form.pair || !form.pnl) return; const trade = { ...form, date: new Date().toISOString() }; setJournal([trade, ...journal]); setForm({ pair: "", direction: "", risk: "", rr: "", result: "", pnl: "", notes: "" }); };

const totalPnL = journal.reduce((acc, t) => acc + Number(t.pnl), 0);

const dailyPnL = {}; journal.forEach((trade) => { const day = new Date(trade.date).toLocaleDateString(); dailyPnL[day] = (dailyPnL[day] || 0) + Number(trade.pnl); });

const days = Object.keys(dailyPnL);

return ( <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-gray-950 text-white p-6"> <div className="max-w-7xl mx-auto space-y-8">

<motion.h1
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-5xl font-extrabold text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
    >
      Elite Trading Journal
    </motion.h1>

    {/* CHECKLIST */}
    <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl mb-4">Pre-Trade Checklist</h2>
        <div className="space-y-3">
          {checklist.map((item, i) => (
            <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
              <span>{item.text}</span>
              <div className="flex gap-4 items-center">
                <label className="flex items-center gap-1">
                  <Checkbox checked={item.yes} onCheckedChange={() => handleChecklist(i, "yes")} /> YES
                </label>
                <label className="flex items-center gap-1">
                  <Checkbox checked={item.no} onCheckedChange={() => handleChecklist(i, "no")} /> NO
                </label>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* ADD TRADE */}
    <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-2xl">Log New Trade</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input placeholder="Pair" value={form.pair} onChange={(e) => setForm({ ...form, pair: e.target.value })} />
          <Input placeholder="Direction" value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value })} />
          <Input placeholder="Risk %" value={form.risk} onChange={(e) => setForm({ ...form, risk: e.target.value })} />
          <Input placeholder="RR" value={form.rr} onChange={(e) => setForm({ ...form, rr: e.target.value })} />
          <Input placeholder="Result" value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value })} />
          <Input placeholder="PnL ($)" value={form.pnl} onChange={(e) => setForm({ ...form, pnl: e.target.value })} />
        </div>
        <Textarea placeholder="Trade Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <Button onClick={addTrade} className="w-full">
          <Plus className="w-4 h-4 mr-2" /> Add Trade
        </Button>
      </CardContent>
    </Card>

    {/* CALENDAR PNL */}
    <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl mb-4">PnL Calendar View</h2>
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
          {days.map((day, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl text-center font-semibold transition-all duration-300 hover:scale-105 ${
                dailyPnL[day] >= 0
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              <div className="text-xs opacity-70">{day}</div>
              <div>${dailyPnL[day]}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* TOTAL PNL */}
    <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
      <CardContent className="p-8 text-center">
        <h2 className="text-2xl">Total PnL</h2>
        <div className={`text-4xl font-bold mt-2 ${totalPnL >= 0 ? "text-green-400" : "text-red-400"}`}>
          ${totalPnL}
        </div>
      </CardContent>
    </Card>

  </div>
</div>

); }
