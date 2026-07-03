/**
 * Team member types
 * @module Types/Team
 * @description Team member data structures for the Our Team page and admin panel.
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  email?: string;
  bio?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMemberInput {
  name: string;
  role: string;
  image: string;
  email?: string;
  bio?: string;
  order: number;
  isActive: boolean;
}
