import { editorialProjects, supportProjects } from './portfolioEditorial'
import { kinderbotEditorial } from './kinderbotCase'
import { cadflowEditorialProject } from './cadflowCase'
import { printEngineeringCases } from './printEngineeringCases'
import { printAppliedCases } from './printAppliedCases'

export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const revised = project => ({ ...project, ...printEngineeringCases[project.slug], ...printAppliedCases[project.slug] })
export const printProjects = [...editorialProjects, kinderbotEditorial, cadflowEditorialProject].map(revised)
export const printSupport = supportProjects.map(revised)
export const totalPages = 2 + printProjects.length * 2 + 2
