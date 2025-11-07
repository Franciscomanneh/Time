"use client"
import React, { useState, useEffect, useRef } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Sun, Moon, Play, RotateCcw } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Clock() {
  const [time, setTime] = useState(new Date())
  const [is24Hour, setIs24Hour] = useState(false)
  const [isClient, setIsClient] = useState(false)

  const [timerHours, setTimerHours] = useState("")
  const [timerMinutes, setTimerMinutes] = useState("")
  const [timerTotalSeconds, setTimerTotalSeconds] = useState(0)
  const [timerActive, setTimerActive] = useState(false)
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null)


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

  useEffect(() => {
    if (timerActive && timerTotalSeconds > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerTotalSeconds(prev => prev - 1)
      }, 1000)
    } else if (timerTotalSeconds === 0) {
      setTimerActive(false)
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [timerActive, timerTotalSeconds])

  const handleStartTimer = () => {
    const hours = parseInt(timerHours, 10) || 0
    const minutes = parseInt(timerMinutes, 10) || 0
    const totalSeconds = (hours * 3600) + (minutes * 60)
    if (totalSeconds > 0) {
      setTimerTotalSeconds(totalSeconds)
      setTimerActive(true)
    }
  }

  const handleRestartTimer = () => {
    setTimerActive(false)
    setTimerTotalSeconds(0)
    setTimerHours("")
    setTimerMinutes("")
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current)
    }
  }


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
  
  const formatTimer = () => {
    const hours = Math.floor(timerTotalSeconds / 3600).toString().padStart(2, '0')
    const minutes = Math.floor((timerTotalSeconds % 3600) / 60).toString().padStart(2, '0')
    const seconds = (timerTotalSeconds % 60).toString().padStart(2, '0')
    return `${hours}:${minutes}:${seconds}`
  }


  if (!isClient) {
    return (
      <div className="space-y-8">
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
        <Card className="w-full max-w-2xl text-center shadow-2xl border-2">
            <CardHeader>
                <CardTitle><Skeleton className="h-7 w-2/5 mx-auto" /></CardTitle>
            </CardHeader>
            <CardContent className="p-8 md:p-12">
                <Skeleton className="h-12 w-3/5 mx-auto" />
            </CardContent>
            <CardFooter className="flex justify-center space-x-4 p-6 bg-muted/50">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
            </CardFooter>
        </Card>
      </div>
    )
  }

  const { hoursStr, minutes, seconds, ampm } = formatTime(time);

  return (
    <div className="space-y-8">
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
      <Card className="w-full max-w-2xl text-center shadow-2xl border-2">
        <CardHeader>
          <CardTitle>Countdown Timer</CardTitle>
        </CardHeader>
        <CardContent className="p-8 md:p-12">
          {timerActive || timerTotalSeconds > 0 ? (
            <div className="text-6xl md:text-8xl font-bold tracking-tight text-primary tabular-nums">
              {formatTimer()}
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Input
                type="number"
                placeholder="Hours"
                value={timerHours}
                onChange={(e) => setTimerHours(e.target.value)}
                className="w-24 text-center"
                min="0"
              />
              <span className="text-2xl font-bold">:</span>
              <Input
                type="number"
                placeholder="Mins"
                value={timerMinutes}
                onChange={(e) => setTimerMinutes(e.target.value)}
                className="w-24 text-center"
                min="0"
                max="59"
              />
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center space-x-4 p-6 bg-muted/50">
          <Button onClick={handleStartTimer} disabled={timerActive}>
            <Play className="mr-2 h-4 w-4" /> Start
          </Button>
          <Button onClick={handleRestartTimer} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" /> Restart
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
