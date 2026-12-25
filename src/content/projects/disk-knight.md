---
title: "DiskKnight"
tag: "Personal Project"
summary: "An installable web app for cataloguing, rating, and sharing a physical music collection, built with React and Supabase."
order: 5
photos: ["project/diskknight/diskknight-logo.png", "project/diskknight/schema-light.svg"]
skills: [ "REST APIs", "App Development", "JavaScript"]
---

## Overview

DiskKnight helps audiophiles keep track of, organize, and rate their favourite albums, with a focus on physical music collections. Users can search a large public music database, save the albums they own, and build a personal library.

Physical collections are unique and personal, yet most modern music apps focus on streaming and algorithms. As a vinyl and CD collector, I wanted a simple, respectful way to catalogue the music I own and share it with others. It was also my hands-on route into learning React and full-stack development.

Try it out here and check out the repo! 

https://diskknight.vercel.app/

https://github.com/tamzishe/DiskKnight

## Features

- **Search:** Find albums by title and artist through the MusicBrainz API, with cover art fetched alongside each result.
- **Collection management:** Save albums to a Collection, mark them as Listened, or add them to Listen Later and Want lists.
- **Ratings:** Rate albums on a word-based scale (Perfect, Excellent, Amazing, Great, Good, Mid, Bad), shown as colour-coded badges and editable at any time.
- **Sorting:** Order any collection by date added, title, or rating.
- **Profiles:** Set a bio and profile photo, follow other collectors, and browse their Collections and Listened lists.
- **User search:** Find other users by username.
- **Authentication:** Email and password sign up, sign in, and sign out.
- **Progressive Web App:** Installable on desktop and mobile, with a mobile-first layout.

## Tech Stack

- **Frontend:** React, Vite, React Router, CSS Modules, vite-plugin-pwa
- **Backend:** Supabase (Auth, PostgreSQL, Storage)
- **APIs and assets:** MusicBrainz, Cover Art Archive, Google Fonts (Outfit)
- **Hosting and tooling:** Vercel, Node.js
- **Languages:** JavaScript (ES6+), HTML, CSS

## Engineering Decisions

**Choosing a music data source.** I chose MusicBrainz with the Cover Art Archive over iTunes because of gaps in the iTunes catalogue. Searching release groups instead of individual releases keeps different pressings of one album from cluttering the results.

**Caching metadata.** Album details are cached in the database, so Collection and Listened pages don't repeat calls to MusicBrainz.

**Keeping lists consistent.** A central set of handlers enforces the rules between lists. Want and Listen Later are mutually exclusive, collecting an album removes it from Want, and listening to it removes it from Listen Later.

**Designing for mobile.** The interface uses a dark theme with teal accents, a centred narrow layout, bottom-sheet modals, and a grid of square album cards.

## What I Learned

- Database constraints need to match the data model. Unique constraints on the combination of user and album fixed recurring bugs caused by single-column ones.
- Row Level Security has to be planned for every action, including updates, file storage, and reading other users' data.
- Supabase's nested `select()` syntax can join related tables without separate queries.