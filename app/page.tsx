import { Dashboard } from '@/components/dashboard'
import { EnergyChart } from '@/components/energy-chart'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { MaintenanceAlerts } from '@/components/maintenance-alerts'
import { Navbar } from '@/components/navbar'
import { PanelGrid } from '@/components/panel-grid'
import { Technology } from '@/components/technology'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Dashboard />
        <EnergyChart />
        <PanelGrid />
        <MaintenanceAlerts />
        <Technology />
      </main>
      <Footer />
    </>
  )
}
