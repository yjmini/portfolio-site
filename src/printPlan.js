import { editorialProjects, supportProjects } from './portfolioEditorial'
import { kinderbotEditorial } from './kinderbotCase'
import { cadflowEditorialProject } from './cadflowCase'
import { printEngineeringCases } from './printEngineeringCases'
import { printAppliedCases } from './printAppliedCases'
import hydraulic from './printHydraulicRevision'
import field from './printFieldRevision'

export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const revisions = { ...field, 'hydraulic-robot-rl': hydraulic, ...printAppliedCases }
const revised = project => ({ ...project, ...printEngineeringCases[project.slug], ...revisions[project.slug] })
export const printProjects = [...editorialProjects, kinderbotEditorial, cadflowEditorialProject].map(revised)
export const printSupport = supportProjects.map(revised)
export const totalPages = 2 + printProjects.length * 2 + 2
