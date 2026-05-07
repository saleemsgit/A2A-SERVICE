# A2AServicesClient

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.11.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


Hosting
```
{
  "hosting": {
    "public": "dist/a2-a-services-client/browser/",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ]
    ,
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```
Old Navbar
```
<nav class="fixed top-0 z-[9999] w-full bg-white border-b border-gray-200">
  <div
    class="container flex flex-wrap items-center justify-between p-4 mx-auto"
  >
    <a class="flex items-center space-x-3 rtl:space-x-reverse">
      <img routerLink="/" src="./logo.png" class="h-10 cursor-pointer" alt="" />
    </a>
    <div
      class="flex space-x-3 2xl:gap-5 2xl:order-2 2xl:space-x-0 rtl:space-x-reverse"
    >
      <!-- <div class="flex mt-1">
        <svg
          class="outline-none cursor-pointer"
          routerLink="/cart"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="30"
          height="30"
        >
          <path
            d="M7 4h14l-1.68 8.39a3 3 0 0 1-2.95 2.61H8.64a3 3 0 0 1-2.95-2.61L4 2H2V0h3a1 1 0 0 1 .98.8L6.56 6H20v2H6.89l-.2-1H5.25l.36 1.8L6.55 10h10.82a1 1 0 0 0 .98-.8L18.89 6H7.11L6.65 4H7zM7 22a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm10 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"
          />
        </svg>
        <div class="px-1.5 mt-[-7px] text-sm rounded-full h-5 bg-mainColor">
          {{ cartService.getCart().length }}
        </div>
      </div> -->
      <button
        type="button"
        routerLink="/contact-us"
        class="px-4 py-2 text-sm font-medium text-center border rounded-md border-mainColor text-mainColor"
      >
        INQUIRIES
      </button>
      <button
      (click)="toggle()"
        data-collapse-toggle="navbar-sticky"
        type="button"
        class="inline-flex items-center justify-center w-10 h-10 p-2 text-sm text-gray-500 rounded-lg 2xl:hidden"
        aria-controls="navbar-sticky"
        aria-expanded="false"
      >
        <span class="sr-only">Open main menu</span>
        <svg
          class="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 17 14"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M1 1h15M1 7h15M1 13h15"
          />
        </svg>
      </button>
    </div>

    <!-- <div
      class="items-center justify-between w-full bg-opacity-0 md:flex md:w-auto md:order-1"
      id="navbar-sticky"
    > -->
    <div
      class="items-center justify-between w-full bg-opacity-0 2xl:flex 2xl:w-auto md:order-1 2xl:mr-5 "
      id="navbar-sticky"
    >
      <ul
        [class]="isShow ? 'flex' : 'hidden'"
        class="flex-col items-center h-[90vh] 2xl:h-auto gap-10 p-4 mt-4 overflow-y-auto font-medium border border-gray-100 rounded-lg 2xl:gap-0 2xl:flex 2xl:p-0 bg-gray-50 2xl:space-x-8 rtl:space-x-reverse 2xl:flex-row 2xl:mt-0 2xl:border-0 2xl:bg-white"
      >
        @for (navItem of navItems; track navItem.key) { @if
        (navItem.subItems.length > 0) {
        <li class=" group">
          <button
            id="dropdownNavbarLink"
            class="flex items-center justify-between px-3 py-2 uppercase md:p-0"
            routerLinkActive="text-mainColor"
          >
            <span (click)="hide()" routerLink="{{ navItem.path }}">{{ navItem.name }}</span>
            <svg
            (click)="toggleSubItem(navItem.key)"
              class="w-2.5 h-2.5 ms-2.5 2xl:hidden"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m1 1 4 4 4-4"
              />
            </svg>
          </button>
          <div
            [class]="visibleKey==navItem.key ? 'block 2xl:hidden' : 'hidden'"
            class="z-10 font-normal 2xl:bg-white 2xl:divide-y 2xl:divide-gray-100 2xl:rounded-lg 2xl:shadow 2xl:absolute 2xl:group-hover:block"
          >
            <ul
              class="py-2 text-sm text-gray-700 w-36"
              aria-labelledby="dropdownNavbarLink"
            >
              @for (subItem of navItem.subItems; track subItem.key) {
              <li>
                <a
                (click)="hide()"
                  routerLink="{{ subItem.path }}"
                  class="block px-4 py-2 uppercase hover:bg-gray-100"
                  >{{ subItem.name }}</a
                >
              </li>
              }
            </ul>
          </div>
        </li>
        }@else {
        <li>
          <a
            (click)="hide()"
            routerLink="{{ navItem.path }}"
            class="block px-3 py-2 uppercase md:bg-transparent md:p-0"
            aria-current="page"
            routerLinkActive="text-mainColor"
            >{{ navItem.name }}</a
          >
        </li>
        } }
      </ul>
    </div>
  </div>
</nav>
```