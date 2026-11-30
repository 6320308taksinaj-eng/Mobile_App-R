/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/calc`; params?: Router.UnknownInputParams; } | { pathname: `/counter`; params?: Router.UnknownInputParams; } | { pathname: `/greet`; params?: Router.UnknownInputParams; } | { pathname: `/hello`; params?: Router.UnknownInputParams; } | { pathname: `/`; params?: Router.UnknownInputParams; } | { pathname: `/list`; params?: Router.UnknownInputParams; } | { pathname: `/profile`; params?: Router.UnknownInputParams; } | { pathname: `/studentapi`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/calc`; params?: Router.UnknownOutputParams; } | { pathname: `/counter`; params?: Router.UnknownOutputParams; } | { pathname: `/greet`; params?: Router.UnknownOutputParams; } | { pathname: `/hello`; params?: Router.UnknownOutputParams; } | { pathname: `/`; params?: Router.UnknownOutputParams; } | { pathname: `/list`; params?: Router.UnknownOutputParams; } | { pathname: `/profile`; params?: Router.UnknownOutputParams; } | { pathname: `/studentapi`; params?: Router.UnknownOutputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/calc${`?${string}` | `#${string}` | ''}` | `/counter${`?${string}` | `#${string}` | ''}` | `/greet${`?${string}` | `#${string}` | ''}` | `/hello${`?${string}` | `#${string}` | ''}` | `/${`?${string}` | `#${string}` | ''}` | `/list${`?${string}` | `#${string}` | ''}` | `/profile${`?${string}` | `#${string}` | ''}` | `/studentapi${`?${string}` | `#${string}` | ''}` | `/_sitemap${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString | Router.ExternalPathString | `/calc` | `/counter` | `/greet` | `/hello` | `/` | `/list` | `/profile` | `/studentapi` | `/_sitemap`; params?: Router.UnknownInputParams; };
    }
  }
}
