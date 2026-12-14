import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import type { DocumentData, QueryDocumentSnapshot, Unsubscribe } from 'firebase/firestore'
import { firestore } from '../firebase'
import type {
  AttendanceRecord,
  DashboardSettings,
  Employee,
  LeaveRequest,
  PermissionRecord,
} from '../types'

type ErrorHandler = (error: Error) => void

function mapDocument<T>(document: QueryDocumentSnapshot<DocumentData>): T {
  return { id: document.id, ...document.data() } as T
}

function subscribeCollection<T>(
  collectionName: string,
  onData: (items: T[]) => void,
  onError: ErrorHandler,
): Unsubscribe {
  if (!firestore) return () => undefined
  return onSnapshot(
    collection(firestore, collectionName),
    (snapshot) => onData(snapshot.docs.map((item) => mapDocument<T>(item))),
    (error) => onError(error),
  )
}

export function subscribeEmployees(onData: (items: Employee[]) => void, onError: ErrorHandler): Unsubscribe {
  return subscribeCollection<Employee>('employees', onData, onError)
}

export function subscribeLeaves(onData: (items: LeaveRequest[]) => void, onError: ErrorHandler): Unsubscribe {
  return subscribeCollection<LeaveRequest>('leaveRequests', onData, onError)
}

export function subscribeAttendance(onData: (items: AttendanceRecord[]) => void, onError: ErrorHandler): Unsubscribe {
  return subscribeCollection<AttendanceRecord>('attendanceRecords', onData, onError)
}

export function subscribePermissions(onData: (items: PermissionRecord[]) => void, onError: ErrorHandler): Unsubscribe {
  return subscribeCollection<PermissionRecord>('permissions', onData, onError)
}

export function subscribeDashboardSettings(
  onData: (settings: Partial<DashboardSettings>) => void,
  onError: ErrorHandler,
): Unsubscribe {
  if (!firestore) return () => undefined
  return onSnapshot(
    doc(firestore, 'settings', 'dashboard'),
    (snapshot) => onData(snapshot.exists() ? snapshot.data() as Partial<DashboardSettings> : {}),
    (error) => onError(error),
  )
}

export async function createEmployee(employee: Omit<Employee, 'id'>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await addDoc(collection(firestore, 'employees'), { ...employee, createdAt: serverTimestamp() })
}

export async function createLeave(leave: Omit<LeaveRequest, 'id'>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await addDoc(collection(firestore, 'leaveRequests'), { ...leave, createdAt: serverTimestamp() })
}

export async function updateLeaveStatus(id: string, status: LeaveRequest['status']): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await updateDoc(doc(firestore, 'leaveRequests', id), { status, updatedAt: serverTimestamp() })
}

export async function createAttendance(attendance: Omit<AttendanceRecord, 'id'>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await addDoc(collection(firestore, 'attendanceRecords'), { ...attendance, createdAt: serverTimestamp() })
}

export async function updateAttendance(id: string, data: Partial<AttendanceRecord>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await updateDoc(doc(firestore, 'attendanceRecords', id), { ...data, updatedAt: serverTimestamp() })
}

export async function createPermission(permission: Omit<PermissionRecord, 'id'>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await addDoc(collection(firestore, 'permissions'), { ...permission, createdAt: serverTimestamp() })
}

export async function saveDashboardSettings(settings: Partial<DashboardSettings>): Promise<void> {
  if (!firestore) throw new Error('Firebase is not configured.')
  await setDoc(doc(firestore, 'settings', 'dashboard'), settings, { merge: true })
}
