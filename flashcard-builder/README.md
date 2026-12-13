NEXT STEPS:

🏁 Step 1 - Wired up the manual click for prompt
🏁 Step 2 - Wire up Select Response
🏁 Step 3 - When in prompt command mode voice results shows the result in the prompt div
🏁 Step 4 - Upgrade to Angular 22
🏁 Step 5 - Make the gather control for prompt small and locked onto the lower left
🏁 Step 5 - Make the gather control for prompt small and locked onto the lower left
🏁 Step 6 - Create A Service that each gatherer has its own version so I can use a signal that is isolated to each gatherer
🏁 Step 7 - Create A Clear Button For Prompt
🏁 Step 8 - Create An Overwite vs Append Toggle For Prompt
🏁 Step 9 - Create A Clear Button For Result
🏁 Step 10 - Create An Overwite vs Append Toggle For Result
🏁 Step 10 - For Prompt Overwrite or append depending on the user's choice
🏁 Step 11 - For Promt get clear working
🏁 Step 12 - When in response command voice show voice results in the response div
🏁 Step 13 - Make the content viewer section a reusable component
🏁 Step 14 - Update the prompt to use the new component
🏁 Step 15 - Update the result to use the new component
🏁 Step 16 - Make it so we can manually edit gatherer data.
🏁 Step 16a - create a app-editor component that will use monoco editor
🏁 Step 16a.0 - create a new component
🏁 Step 16a.2 - install monoco
🏁 Step 16a.3 - render monoco editor
🏁 Step 16a.4 - populate monoco editor
🏁 Step 16a.5 - sync current voice result to monoco
🏁 FIX THE CRAZY WORKER CONSOLE LOG FOR MONOCO
🏁Step 16a.6 - sync monoco/manual edit results to voice
🏁Step 16a.7 - implement toggle based on the manual edit button

🏁Step 16b - add a new gatherer controls publish signal...

🏁 Step 17 - Create a JSON when I create a response.
🏁 Step 17a - Disable the Create Flashcard Button until their are values inside of Prompt/Edit
🏁 Step 17b - Create a flashcard when the user clicks Create Flash
🏁 Step 17c - Create a material design table and add a row when a response is created.
🏁 Step 17d - Add ability to edit from the table.
🏁 Step 17e - Add ability to delete from the table.

🏁 Step 18 - Implement export (2 sessions guess)
🏁 Step 19 - Implement import (3 sessions guess)
🏁 Step 20 - Make Editors Hideable  (1 sessions guess)
☑️ Step 21 - Deployment - ilikeemail.com (2 sessions)

# FlashcardBuilder

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
