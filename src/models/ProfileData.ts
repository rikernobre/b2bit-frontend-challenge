import type { Profile } from "./types";

export class ProfileData {
  nome: string;
  sobrenome: string;
  avatar?: string; 
  email: string;

  constructor(profile: Profile) {
    this.nome = profile.name;
    this.sobrenome = profile.last_name;
    this.avatar = profile.avatar?.image_low_url;
    this.email = profile.email;
  }

  getFullName(): string {
    return `${this.nome} ${this.sobrenome}`;
  }
}
