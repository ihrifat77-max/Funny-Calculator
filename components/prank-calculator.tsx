"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Funny prank "answers" shown when user presses =
const PRANK_ANSWERS = [
  "420",
  "Biye koro!",
  "Chicken Biriyani",
  "Tumi 1st!",
  "Bhalobashi <3",
  "Error: Mathay gondogol",
  "69 nice",
  "Hisab milche na",
  "Cha khaite jao",
  "Tomar IQ = 0",
  "Bhai, Google koro",
  "Ami clanto, ghum dorkar",
  "Calculator nosto",
  "Answer gopon",
  "Pagol naki?",
  "Mago, eto kothin!",
  "Fail nishchit",
  "Prem e poro",
  "Infinity + 1",
  "Bhuter hisab",
  "Bhai, math diye jibon cholbe na",
  "Calculator-o ekhon tired, cha khaite gese!",
  "Udvash e taka ki baal falaite diso",
  "Bhaissidi te to calculator allowed na",
]

const BUTTONS = [
  ["AC", "+/-", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
]

export function PrankCalculator() {
  const [display, setDisplay] = useState("0")
  const [expression, setExpression] = useState("")
  const [justEvaluated, setJustEvaluated] = useState(false)

  const handleClick = (val: string) => {
    // After a prank answer is shown, any new input starts fresh
    if (justEvaluated && val !== "AC" && val !== "=") {
      setDisplay("0")
      setExpression("")
      setJustEvaluated(false)
    }

    if (val === "AC") {
      setDisplay("0")
      setExpression("")
      setJustEvaluated(false)
      return
    }

    if (val === "=") {
      const prank = PRANK_ANSWERS[Math.floor(Math.random() * PRANK_ANSWERS.length)]
      setDisplay(prank)
      setJustEvaluated(true)
      return
    }

    if (val === "+/-") {
      setDisplay((d) => {
        if (d === "0") return d
        return d.startsWith("-") ? d.slice(1) : "-" + d
      })
      return
    }

    if (val === "%") {
      setDisplay((d) => {
        const n = Number.parseFloat(d)
        if (Number.isNaN(n)) return d
        return String(n / 100)
      })
      return
    }

    // Operators
    if (["÷", "×", "-", "+"].includes(val)) {
      setExpression(display + " " + val + " ")
      setDisplay("0")
      return
    }

    // Numbers and dot
    setDisplay((d) => {
      if (val === "." && d.includes(".")) return d
      if (d === "0" && val !== ".") return val
      if (d.length >= 12) return d
      return d + val
    })
  }

  return (
    <Card className="w-full max-w-sm p-4 shadow-xl">
      {/* Display */}
      <div className="mb-4 rounded-lg bg-foreground text-background p-5 text-right overflow-hidden min-h-40 flex flex-col justify-end">
        <div className="h-5 text-sm font-mono opacity-60 truncate">{expression}</div>
        <div
          className={`font-mono font-semibold break-words leading-tight ${
            justEvaluated
              ? display.length > 22
                ? "text-xl"
                : display.length > 14
                  ? "text-2xl"
                  : "text-3xl"
              : "text-4xl truncate"
          }`}
        >
          {display}
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {BUTTONS.flat().map((btn) => {
          const isOperator = ["÷", "×", "-", "+", "="].includes(btn)
          const isFunction = ["AC", "+/-", "%"].includes(btn)
          const isWide = btn === "0"

          return (
            <Button
              key={btn}
              onClick={() => handleClick(btn)}
              variant={isOperator ? "default" : isFunction ? "secondary" : "outline"}
              className={`h-14 text-lg font-semibold ${isWide ? "col-span-2" : ""}`}
            >
              {btn}
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
