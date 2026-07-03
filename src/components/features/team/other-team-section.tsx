/**
 * OtherTeamSection — Simple 4-card grid of additional team members
 * (image, name, position) shown below the main profile sections.
 * @module Features/Team/OtherTeamSection
 */
'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export interface OtherTeamMember {
  name: string;
  position: string;
  image: string;
}

export interface OtherTeamSectionProps {
  members: OtherTeamMember[];
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

export function OtherTeamSection({ members }: OtherTeamSectionProps): ReactNode {
  if (members.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div
        className="flex w-full flex-col gap-6 sm:gap-8"
        style={{ padding: '1%' }}
      >
        <div className="text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-yellow sm:w-12" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow sm:text-sm">
              Our Other Team
            </span>
            <span className="h-px w-8 bg-yellow sm:w-12" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl md:text-4xl">
            The Rest Of The Crew
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-gray-600 sm:text-base">
            Behind every successful trip is a wider team of planners, drivers,
            coordinators, hospitality experts, and local cultural specialists.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 * i, ease: easeOut }}
              className="group overflow-hidden rounded-2xl border-2 border-gray-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-4">
                  <h3 className="text-sm font-extrabold text-white sm:text-base">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-yellow sm:text-xs">
                    {member.position}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
