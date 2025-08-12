import { ThemeProvider } from "@/components/theme-provider"
import { ChartBar } from "./components/custom/chart-bar"
import { SelectScrollable } from "./components/custom/select-scrollabel"
import { SwitchForm } from "./components/custom/switch-form"
import { TableDemo } from "./components/custom/table-demo"
import { ModeToggle } from "./components/mode-toggle"
import { Button } from "./components/ui/button"
import { Input } from "./components/ui/input"
import { Slider } from "./components/ui/slider"
import { SidebarInset, SidebarProvider } from "./components/ui/sidebar"
import { AppSidebar } from "./components/custom/Menu/app-sidebar"
import { SiteHeader } from "./components/custom/site-header"
import { LoginForm } from "./components/custom/LoginPage/login-form"
// import { CollapsibleDemo } from "./components/custom/collapsible-demo"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />

        <SidebarInset>
          <SiteHeader />

          <div className="w-[98%] mx-auto my-4 flex flex-col gap-4">
            <div className="flex justify-center gap-4">
              <ModeToggle />
              <Button>Botão Teste</Button>
            </div>

            <div className="flex flex-col gap-4 m">
              <div className="flex gap-4">
                <Input placeholder="Digite qualquer coisa..." />
                <SelectScrollable />
              </div>

              <div className="flex gap-4">
                <TableDemo />
                <ChartBar />
              </div>

              <Slider
                defaultValue={[50]}
                max={100}
                step={1}
              />

              {/* <CollapsibleDemo /> */}
              <SwitchForm />

              <LoginForm />
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider >
  )
}

export default App