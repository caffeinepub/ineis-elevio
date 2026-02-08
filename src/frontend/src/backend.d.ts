import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MiningRig {
    algorithm: string;
    hashrate: number;
    name: string;
    electricityCostPerKwh: number;
    powerUsage: number;
    uptimePercent: number;
    hashrateUnit: string;
    notes?: string;
    poolFeePercent: number;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addRig(rig: MiningRig): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteRig(rigName: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getRig(rigName: string): Promise<MiningRig | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listRigs(): Promise<Array<MiningRig>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateRig(rigName: string, updatedRig: MiningRig): Promise<void>;
}
