import * as faceapi from 'face-api.js'
import type { Employee } from '../types'

let modelPromise: Promise<void> | undefined

export async function loadFaceModels() {
  if (!modelPromise) {
    const modelUrl = `${import.meta.env.BASE_URL}models`
    modelPromise = Promise.all([
      faceapi.nets.ssdMobilenetv1.loadFromUri(modelUrl),
      faceapi.nets.faceLandmark68Net.loadFromUri(modelUrl),
      faceapi.nets.faceRecognitionNet.loadFromUri(modelUrl),
    ]).then(() => undefined)
  }
  await modelPromise
}

export async function detectFaceDescriptor(input: HTMLVideoElement | HTMLImageElement) {
  await loadFaceModels()
  const result = await faceapi
    .detectSingleFace(input, new faceapi.SsdMobilenetv1Options({
      minConfidence: 0.8,
      maxResults: 1,
    }))
    .withFaceLandmarks()
    .withFaceDescriptor()
  return result?.descriptor
}

export async function matchEmployeeFace(
  input: HTMLVideoElement,
  employees: Employee[],
) {
  const descriptor = await detectFaceDescriptor(input)
  if (!descriptor) return undefined

  let bestEmployee: Employee | undefined
  let bestDistance = Number.POSITIVE_INFINITY
  employees.forEach((employee) => {
    if (!employee.faceDescriptor?.length) return
    const distance = faceapi.euclideanDistance(descriptor, Float32Array.from(employee.faceDescriptor))
    if (distance < bestDistance) {
      bestDistance = distance
      bestEmployee = employee
    }
  })

  if (!bestEmployee || bestDistance > 0.45) return undefined
  return { employee: bestEmployee, confidence: Math.max(0, Math.round((1 - bestDistance) * 100)) }
}
