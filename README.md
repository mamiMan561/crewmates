# Web Development Project 7 - *Crewmates*

Submitted by: **Mohammed Esmael**

This web app: **An Among Us–themed Crewmate Creator built with React, Vite, React Router, and Supabase. Users can create custom crewmates with a name, speed, and color, then view them all in a gallery, edit them, delete them, and visit a unique detail page for each one. Full CRUD is backed by a Supabase Postgres database.**

Time spent: **4** hours spent in total

## Required Features

The following **required** functionality is completed:


- [x] **The web app contains a page that features a create form to add a new crewmate**
  - Users can name the crewmate
  - Users can set the crewmate’s attributes by clicking on one of several values
- [x] **The web app includes a summary page of all the user’s added crewmates**
  -  The web app contains a summary page dedicated to displaying all the crewmates the user has made so far
  -  The summary page is sorted by creation date such that the most recently created crewmates appear at the top
- [x] **A previously created crewmate can be updated from the list of crewmates in the summary page**
  - Each crewmate has an edit button that will take users to an update form for the relevant crewmate
  - Users can see the current attributes of their crewmate on the update form
  - After editing the crewmate's attribute values using the form, the user can immediately see those changes reflected in the update form and on the summary page 
- [x] **A previously created crewmate can be deleted from the crewmate list**
  - Using the edit form detailed in the previous _crewmates can be updated_ feature, there is a button that allows users to delete that crewmate
  - After deleting a crewmate, the crewmate should no longer be visible in the summary page
- [x] **Each crewmate has a direct, unique URL link to an info page about them**
  - Clicking on a crewmate in the summary page navigates to a detail page for that crewmate
  - The detail page contains extra information about the crewmate not included in the summary page
  - Users can navigate to the edit form from the detail page

The following **optional** features are implemented:

- [ ] A crewmate can be given a category upon creation which restricts their attribute value options
  - e.g., a Dungeons and Dragons class or a development team role (project manager, product owner, etc.)
  - User can choose a `category` option to describe their crewmate before any attributes are specified
  - Based on the category value, users are allowed to access only a subset of the possible attributes
- [ ] A section of the summary page, displays summary statistics about a user’s crew on their crew page
  - e.g., the percent of members with a certain attribute 
- [ ] The summary page displays a custom “success” metric about a user’s crew which changes the look of the crewmate list
  - e.g., a pirate crew’s predicted success at commandeering a new galley


The following **additional** features are implemented:

* [x] Each crewmate card in the gallery has a dynamic colored glow that matches the crewmate's chosen color.
* [x] The detail page shows a dynamic commentary message based on the crewmate's speed (e.g., warns you when a crewmate is too slow).

## Video Walkthrough

Here's a walkthrough of implemented user stories:
<div>
    <a href="https://www.loom.com/share/3a755a4d2ba1455d81714d82a4004589">
      <p>crewmates - 21 July 2026 - Watch Video</p>
    </a>
    <a href="https://www.loom.com/share/3a755a4d2ba1455d81714d82a4004589">
      <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/3a755a4d2ba1455d81714d82a4004589-b2cfe6673266703e-full-play.gif#t=0.1">
    </a>
  </div>
## Notes

The trickiest part of this project was getting the Supabase connection working. A few things tripped me up:
- I initially pasted the full API URL (`https://<project>.supabase.co/rest/v1/`) into my `.env`. Because `supabase-js` appends `/rest/v1/` itself, this produced a doubled path and an "invalid path specified in request URL" error. The fix was using just the base project URL with no `/rest/v1/` and no trailing slash.
- Inserts were silently failing at first because my original code didn't surface Supabase errors, so nothing appeared to happen. Adding `.select()` and logging the `error` object made the problem visible.

## License

    Copyright [2026] [Mohammed Esmael]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.