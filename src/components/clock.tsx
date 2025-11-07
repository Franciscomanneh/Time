"use client"
import React, { useState, useEffect } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Sun, Moon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

export function Clock() {
  const [time, setTime] = useState(new Date())
  const [is24Hour, setIs24Hour] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const storedFormat = localStorage.getItem("chronozen-format")
    if (storedFormat) {
      setIs24Hour(JSON.parse(storedFormat))
    }

    const timerId = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timerId)
  }, [])

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("chronozen-format", JSON.stringify(is24Hour))
    }
  }, [is24Hour, isClient])

  const formatTime = (date: Date) => {
    let hours = date.getHours()
    const minutes = date.getMinutes().toString().padStart(2, '0')
    const seconds = date.getSeconds().toString().padStart(2, '0')
    let ampm = ''

    if (!is24Hour) {
      ampm = hours >= 12 ? 'PM' : 'AM'
      hours = hours % 12
      hours = hours ? hours : 12
    }

    const hoursStr = is24Hour ? hours.toString().padStart(2, '0') : hours.toString()
    
    return { hoursStr, minutes, seconds, ampm }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (!isClient) {
    return (
        <Card className="w-full max-w-2xl text-center shadow-2xl border-2">
            <CardContent className="p-8 md:p-12">
                <Skeleton className="h-20 md:h-28 w-4/5 mx-auto" />
                <Skeleton className="h-7 w-3/5 mx-auto mt-4" />
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 p-6 bg-muted/50">
                <div className="flex items-center space-x-2">
                    <Switch id="time-format-switch-skeleton" disabled />
                    <Label htmlFor="time-format-switch-skeleton">24-Hour Format</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Sun className="h-5 w-5 text-muted-foreground" />
                    <Switch id="theme-switch-skeleton" disabled />
                    <Moon className="h-5 w-5 text-muted-foreground" />
                </div>
            </CardFooter>
        </Card>
    )
  }

  const { hoursStr, minutes, seconds, ampm } = formatTime(time);

  return (
    <Card className="w-full max-w-2xl text-center shadow-2xl border-2">
      <CardContent className="p-8 md:p-12">
        <div key={seconds} className="time-digit-animation flex items-baseline justify-center tabular-nums text-6xl md:text-8xl font-bold tracking-tight text-primary">
            <span>{hoursStr}:{minutes}:{seconds}</span>
            {!is24Hour && <span className="text-3xl md:text-4xl font-semibold ml-3">{ampm}</span>}
        </div>
        <p className="text-lg md:text-2xl text-muted-foreground mt-4">
          {formatDate(time)}
        </p>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 p-6 bg-muted/50">
        <div className="flex items-center space-x-2">
            <Switch
                id="time-format-switch"
                checked={is24Hour}
                onCheckedChange={setIs24Hour}
            />
            <Label htmlFor="time-format-switch">24-Hour Format</Label>
        </div>
        <ThemeToggle />
      </CardFooter>
    </Card>
  )
}
