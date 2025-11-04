export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  category: "FullStack" | "Front-end" | "Back-end" | "UI/UX"
  link?: string
}

