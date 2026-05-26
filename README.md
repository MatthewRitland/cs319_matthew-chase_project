# MS_18

## Members

- Team member #1, Chase Nowlin, cnowlin@iastate.edu

- Team member #2, Matthew Ritland, mattrit@iastate.edu

## Brief project description

We made "The Coding Compendium" which is a website that users may browse and suggest entries of software tools, langauges, and other important historical events! We have included functional encryption and admin privileges and actions, as well as a community forum!

## Setup instructions

### Environment

Make sure to create a .env file in the /config folder (/backend/config/.env) that has one singular line:

- JWT_SECRET=BEICHWORNDO

BEICHWORNDO can be anything, that's the passcode/key used during encryption.

### Frontend/Backend Servers

Make sure that you run "npm install" inside both of the /frontend and /backend root directories.
Ensure that you have local port 5173 available for the frontend, as well as port 8081 available for the backend.

### Database

Ensure you have a MySQL server running locally, with a database named "secoms319".
Make sure to have a MySQL user with access to all privileges on that database with credentials:

- username: secoms319

- password: secoms319

When you import the table csv files into your database, there will be an admin account with the email "testAdmin@gmail.com".
In order to test admin tools using this account, please sign in with the initial password "compendium".

## Known limitations

None that we know of.
