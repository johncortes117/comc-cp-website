import Link from "next/link"
import { ChevronRight, Code, Cpu, Github, Layers, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import IntersectionObserver from "./components/intersection-observer"
import AnimatedBackground from "./components/animated-background"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-6 w-6 text-primary animate-pulse-slow" />
            <span className="text-xl font-bold animated-text">COMC | CP</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary relative group">
              Acerca de
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#clubs" className="text-sm font-medium transition-colors hover:text-primary relative group">
              Clubes
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#events" className="text-sm font-medium transition-colors hover:text-primary relative group">
              Eventos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#resources" className="text-sm font-medium transition-colors hover:text-primary relative group">
              Recursos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary relative group">
              Contacto
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>
          <Button variant="default" size="sm" className="relative overflow-hidden group">
            <span className="relative z-10">Únete a Nosotros</span>
            <span className="absolute inset-0 bg-gradient-to-r from-secondary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </Button>
        </div>
      </header>
      <main>
        <section className="relative">
          <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,transparent,black)]" />
          <div className="container relative py-24 md:py-32 lg:py-40">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary animate-fade-in">
                Bienvenidos a nuestros clubes
              </div>
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl animate-fade-up">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Optimización Matemática Computacional
                </span>{" "}
                &{" "}
                <span className="bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent">
                  Programación
                </span>
              </h1>
              <p className="mb-8 text-xl text-muted-foreground animate-fade-up animate-delay-200">
                Únete a nuestra comunidad de estudiantes apasionados que exploran las fronteras de la optimización matemática y
                la programación
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-up animate-delay-300">
                <Button size="lg" className="group relative overflow-hidden">
                  <span className="relative z-10">Comenzar</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline" className="group relative overflow-hidden">
                  <span className="relative z-10">Saber más</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <IntersectionObserver>
          <section id="about" className="container py-16 md:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center reveal animated-text">
                Acerca de Nuestros Clubes
              </h2>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="rounded-xl border bg-card p-6 shadow-lg transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 reveal animated-border">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 animate-float">
                    <Layers className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">Nuestra Misión</h3>
                  <p className="text-muted-foreground">
                    Buscamos fomentar un entorno colaborativo donde los estudiantes puedan explorar conceptos de optimización
                    matemática y programación, desarrollar habilidades prácticas y trabajar en proyectos innovadores.
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-lg transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 reveal animated-border animate-delay-200">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 animate-float">
                    <Terminal className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">Lo Que Hacemos</h3>
                  <p className="text-muted-foreground">
                    Nuestros clubes organizan talleres, hackathons, competencias y proyectos colaborativos. Proporcionamos
                    recursos y mentoría para ayudar a los miembros a desarrollar sus habilidades y conocimientos en estos campos.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </IntersectionObserver>

        <IntersectionObserver>
          <section id="clubs" className="py-16 md:py-20 animated-gradient">
            <div className="container">
              <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center reveal animated-text">
                Nuestros Clubes
              </h2>
              <Tabs defaultValue="comc" className="mx-auto max-w-4xl reveal">
                <TabsList className="grid w-full grid-cols-2 p-1 rounded-xl bg-muted/50 backdrop-blur">
                  <TabsTrigger
                    value="comc"
                    className="relative overflow-hidden transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-primary/10"
                  >
                    <span className="relative z-10">COMC</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="cp"
                    className="relative overflow-hidden transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary/20 data-[state=active]:to-secondary/10"
                  >
                    <span className="relative z-10">CP</span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="comc" className="mt-6 space-y-6 animate-fade-in">
                  <div className="rounded-xl border bg-gradient-to-br from-card to-card/80 p-6 shadow-lg animated-border">
                    <h3 className="mb-4 text-2xl font-bold">Club de Optimización Matemática Computacional</h3>
                    <p className="mb-4 text-muted-foreground">
                      El COMC se centra en la intersección de las matemáticas, la informática y la teoría de la optimización. Exploramos
                      algoritmos y técnicas para resolver eficientemente problemas complejos de optimización.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card className="overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 bg-gradient-to-br from-muted to-muted/50">
                        <CardHeader>
                          <CardTitle>Áreas de Enfoque</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Optimización lineal y no lineal</li>
                            <li>Optimización convexa</li>
                            <li>Optimización combinatoria</li>
                            <li>Optimización para aprendizaje automático</li>
                            <li>Métodos numéricos</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 bg-gradient-to-br from-muted to-muted/50">
                        <CardHeader>
                          <CardTitle>Actividades</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Talleres de algoritmos</li>
                            <li>Presentaciones de investigación</li>
                            <li>Competencias de optimización</li>
                            <li>Proyectos colaborativos</li>
                            <li>Ponentes invitados de la industria</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="cp" className="mt-6 space-y-6 animate-fade-in">
                  <div className="rounded-xl border bg-gradient-to-br from-card to-card/80 p-6 shadow-lg animated-border">
                    <h3 className="mb-4 text-2xl font-bold">Club de Programación</h3>
                    <p className="mb-4 text-muted-foreground">
                      El CP está dedicado a mejorar las habilidades de programación, las capacidades de resolución de problemas y las
                      prácticas de desarrollo de software. Cubrimos varios lenguajes de programación, paradigmas y aplicaciones.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card className="overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 bg-gradient-to-br from-muted to-muted/50">
                        <CardHeader>
                          <CardTitle>Áreas de Enfoque</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Programación competitiva</li>
                            <li>Desarrollo web y móvil</li>
                            <li>Estructuras de datos y algoritmos</li>
                            <li>Prácticas de ingeniería de software</li>
                            <li>Contribución a código abierto</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 bg-gradient-to-br from-muted to-muted/50">
                        <CardHeader>
                          <CardTitle>Actividades</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Competencias de programación</li>
                            <li>Hackathons</li>
                            <li>Revisiones de código</li>
                            <li>Desarrollo de proyectos</li>
                            <li>Talleres técnicos</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>
        </IntersectionObserver>

        <IntersectionObserver>
          <section id="events" className="container py-16 md:py-20">
            <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center reveal animated-text">
              Próximos Eventos
            </h2>
            <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Taller de Optimización",
                  date: "15 de marzo, 2025",
                  description: "Aprende sobre programación lineal y sus aplicaciones",
                  club: "COMC",
                  gradient: "from-primary/20 to-primary/5",
                },
                {
                  title: "Concurso de Programación Competitiva",
                  date: "2 de abril, 2025",
                  description: "Pon a prueba tus habilidades en nuestra competencia mensual de codificación",
                  club: "CP",
                  gradient: "from-secondary/20 to-secondary/5",
                },
                {
                  title: "Hackathon de Aprendizaje Automático",
                  date: "20-21 de abril, 2025",
                  description: "Construye modelos de ML para resolver problemas de optimización del mundo real",
                  club: "COMC & CP",
                  gradient: "from-accent/20 to-accent/5",
                },
              ].map((event, index) => (
                <Card
                  key={index}
                  className={`overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 reveal animate-delay-${index * 200} animated-border`}
                >
                  <CardHeader className={`bg-gradient-to-r ${event.gradient} pb-2`}>
                    <div className="text-sm text-muted-foreground">{event.date}</div>
                    <CardTitle>{event.title}</CardTitle>
                    <CardDescription>Organizado por {event.club}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p className="text-muted-foreground">{event.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" className="w-full group relative overflow-hidden">
                      <span className="relative z-10">Registrarse</span>
                      <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="mt-10 text-center reveal animate-delay-500">
              <Button variant="outline" className="group relative overflow-hidden">
                <span className="relative z-10">Ver Todos los Eventos</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              </Button>
            </div>
          </section>
        </IntersectionObserver>

        <IntersectionObserver>
          <section id="resources" className="py-16 md:py-20 animated-gradient">
            <div className="container">
              <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center reveal animated-text">
                Recursos
              </h2>
              <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Bibliotecas de Optimización",
                    description: "Colección de bibliotecas y herramientas populares de optimización matemática",
                    icon: <Layers className="h-10 w-10" />,
                    club: "COMC",
                    color: "text-primary",
                  },
                  {
                    title: "Guía de Programación Competitiva",
                    description: "Guía completa de algoritmos y estructuras de datos",
                    icon: <Code className="h-10 w-10" />,
                    club: "CP",
                    color: "text-secondary",
                  },
                  {
                    title: "Repositorio de Proyectos",
                    description: "Accede a nuestros repositorios GitHub con proyectos de ejemplo y plantillas",
                    icon: <Github className="h-10 w-10" />,
                    club: "COMC & CP",
                    color: "text-accent",
                  },
                ].map((resource, index) => (
                  <Card
                    key={index}
                    className={`overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 reveal animate-delay-${index * 200} animated-border`}
                  >
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-muted to-muted/50 ${resource.color} animate-float`}
                      >
                        {resource.icon}
                      </div>
                      <div>
                        <CardTitle>{resource.title}</CardTitle>
                        <CardDescription>{resource.club}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{resource.description}</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" size="sm" className="w-full group relative overflow-hidden">
                        <span className="relative z-10">Acceder al Recurso</span>
                        <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </IntersectionObserver>

        <IntersectionObserver>
          <section id="contact" className="container py-16 md:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl reveal animated-text">
                Únete a Nuestra Comunidad
              </h2>
              <p className="mb-8 text-xl text-muted-foreground reveal animate-delay-200">
                Conéctate con estudiantes de ideas afines y comienza tu viaje en optimización computacional y programación
              </p>
              <div className="grid gap-6 sm:grid-cols-2 reveal animate-delay-300">
                <Card className="bg-gradient-to-br from-primary/20 to-primary/5 transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 animated-border">
                  <CardHeader>
                    <CardTitle>COMC</CardTitle>
                    <CardDescription>Club de Optimización Matemática Computacional</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Únete a nuestras reuniones semanales cada martes a las 5:00 PM en el Aula 301
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full group relative overflow-hidden">
                      <span href="https://forms.gle/QVYrvwfhzMjPEzQo6" className="relative z-10">Unirse a COMC</span>
                      <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </Button>
                  </CardFooter>
                </Card>
                <Card className="bg-gradient-to-br from-secondary/20 to-secondary/5 transition-all hover:shadow-xl hover:translate-y-[-5px] duration-300 animated-border">
                  <CardHeader>
                    <CardTitle>CP</CardTitle>
                    <CardDescription>Club de Programación</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Únete a nuestras reuniones semanales cada jueves a las 6:00 PM en el Aula 302
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full group relative overflow-hidden">
                      <span href="https://forms.gle/QVYrvwfhzMjPEzQo6" className="relative z-10">Unirse a CP</span>
                      <span className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </section>
        </IntersectionObserver>
      </main>
      <footer className="border-t bg-muted/30">
        <div className="container py-8 md:py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <Cpu className="h-6 w-6 text-primary animate-pulse-slow" />
                <span className="text-xl font-bold animated-text">COMC | CP</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empoderando a los estudiantes a través de la excelencia en optimización matemática y programación.
              </p>
            </div>
            <div className="animate-fade-in animate-delay-200">
              <h3 className="mb-4 text-lg font-semibold">Enlaces Rápidos</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="#about"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    Acerca de
                  </Link>
                </li>
                <li>
                  <Link
                    href="#clubs"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    Clubes
                  </Link>
                </li>
                <li>
                  <Link
                    href="#events"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    Eventos
                  </Link>
                </li>
                <li>
                  <Link
                    href="#resources"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    Recursos
                  </Link>
                </li>
              </ul>
            </div>
            <div className="animate-fade-in animate-delay-300">
              <h3 className="mb-4 text-lg font-semibold">Conectar</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="https://www.instagram.com/comc_upec/" target="_blank" className="text-muted-foreground hover:text-secondary transition-colors duration-300">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="https://www.facebook.com/comcupec" target="_blank" className="text-muted-foreground hover:text-secondary transition-colors duration-300">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="https://github.com/johncortes117" target="_blank" className="text-muted-foreground hover:text-secondary transition-colors duration-300">
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href="https://www.linkedin.com/company/club-comc" target="_blank" className="text-muted-foreground hover:text-secondary transition-colors duration-300">
                    LinkedIn
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground animate-fade-in animate-delay-500">
            © {new Date().getFullYear()} COMC & CP. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

