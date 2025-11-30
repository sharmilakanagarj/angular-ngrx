import { createAction, props } from "@ngrx/store";
import { User } from "./store";

export const loadUsersSuccess = createAction(
  '[Store] Load Users Success',
  props<{ users: User[] }>()
);

export const loadUsersFailure = createAction(
  '[Store] Load Users Failure',
  props<{ error: string }>()
);

export const loginUser = createAction(
  '[Store] Login User',
  props<{ userName: string; email: string }>()
);
