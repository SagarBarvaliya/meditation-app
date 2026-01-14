import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-24">
      <div className="max-w-4xl w-full space-y-12 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Meditation Tracker
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your meditation practice, build consistent habits, and discover insights about your mindfulness journey
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/register">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">Sign In</Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mt-16">
          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-semibold mb-2">Track Sessions</h3>
              <p className="text-sm text-muted-foreground">
                Log your meditation sessions with duration, type, mood, and notes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl mb-2">🔥</div>
              <h3 className="font-semibold mb-2">Build Streaks</h3>
              <p className="text-sm text-muted-foreground">
                Stay motivated by tracking consecutive days of practice
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl mb-2">📈</div>
              <h3 className="font-semibold mb-2">Visualize Progress</h3>
              <p className="text-sm text-muted-foreground">
                See charts and statistics about your meditation journey
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
