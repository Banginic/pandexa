import { UserRoleEnum } from "@/features/auth/types";
import { PhotoData } from "@/models/types";
import {
  pgTable,
  varchar,
  boolean,
  timestamp,
  uuid,
  pgEnum,
  jsonb,
  integer,
  date,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", UserRoleEnum);

import { relations } from "drizzle-orm";

// MESSAGES==========================================================
export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 25 }).notNull(),
  email: varchar("email", { length: 30 }).notNull(),
  phone: varchar("phone", { length: 15 }).notNull(),
  subject: varchar("subject", { length: 50 }).notNull(),
  body: varchar("body", { length: 500 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// USERS============================================================
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull().unique(),
  email: varchar({ length: 255 }).notNull().unique(),
  role: userRoleEnum().notNull().default("user"),
  isActive: boolean("is_active").notNull().default(true),
  password: varchar({ length: 255 }).notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// NEWS============================================================
export const news = pgTable("news", {
  id: uuid("id").defaultRandom().primaryKey(),
  subject: varchar({ length: 255 }).notNull(),
  body: varchar({ length: 1000 }).notNull(),
  isActive: boolean().notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// BLOGS===========================================================
export const blogs = pgTable("blogs", {
  id: uuid("id").defaultRandom().primaryKey(),
  author: varchar("author", { length: 255 }).notNull().default(""),
  title: varchar("title", { length: 255 }).notNull().default(""), //tech, health, travel
  body: varchar("body", { length: 1000 }).notNull().default(""),
  slug: varchar("slug", { length: 100 }).notNull(),
  photo: varchar("photo", { length: 255 }).notNull().default(""),
  photoPublicId: varchar("photo_public_id", { length: 255 })
    .notNull()
    .default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// CONTACTS========================================================
export const contacts = pgTable("contact_details", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectInfo.id, { onDelete: "cascade" }),
  whatsApp: varchar("whats_app", { length: 255 }).notNull().default(""),
  email: varchar("email", { length: 255 }).notNull().default(""),
  phone: varchar("phone", { length: 255 }).notNull().default(""),
  facebook: varchar("facebook", { length: 255 }).notNull().default(""),
  instagram: varchar("instagram", { length: 255 }).notNull().default(""),
  tiktok: varchar("tiktok", { length: 255 }).notNull().default(""),
  youTube: varchar("you_tube", { length: 255 }).notNull().default(""),
  twitter: varchar("twitter", { length: 255 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// PROJECT INFO====================================================
export const projectInfo = pgTable("project_info", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectName: varchar("project_name", { length: 255 }).notNull().default(""),
  tagLine: varchar("tag_line", { length: 255 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ADDRESS & LOCATION==============================================
export const locations = pgTable("location", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectInfo.id, { onDelete: "cascade" }),
  country: varchar({ length: 255 }).notNull().default(""),
  state: varchar({ length: 255 }).notNull().default(""),
  city: varchar({ length: 255 }).notNull().default(""),
  address: varchar({ length: 255 }).notNull().default(""),
  currency: varchar({ length: 255 }).notNull().default("USD"),
  language: varchar({ length: 255 })
    .notNull()
    .default("English (United States)"),
  mapPin: jsonb("map_pin").notNull().default({ lat: "", lgn: "" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// VERIFICATIONS===================================================
export const verifications = pgTable("verifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  otp: integer().notNull(),
  otpConfirmation: integer(),
  photos: jsonb("photos").$type<PhotoData[]>().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// BATCHES=========================================================
export const batches = pgTable("batches", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull().unique(),
  slug: varchar({ length: 255 }).notNull().unique(),
  description: varchar({ length: 1000 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// POST===========================================================
export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull().unique(),
  slug: varchar({ length: 255 }).notNull().unique(),
  description: varchar({ length: 1000 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// MEMBERS=========================================================
export const members = pgTable("members", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull().unique(),
  slug: varchar({ length: 255 }).notNull().unique(),
  nickname: varchar({ length: 255 }),
  address: varchar({ length: 255 }),
  phone: varchar({ length: 255 }),
  profession: varchar({ length: 255 }),
  batchId: uuid("batch_id").references(() => batches.id, {
    onDelete: "set null",
  }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  postId: uuid("post_id").references(() => posts.id, { onDelete: "set null" }),
  gender: varchar({ length: 255 }).notNull(),
  profilePhototUrl: varchar({ length: 255 }),
  coverPhototUrl: varchar({ length: 255 }),
  profilePhototPublicId: varchar({ length: 255 }),
  coverPhototPublicId: varchar({ length: 255 }),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// GALLERY==========================================================
export const galleries = pgTable("galleries", {
  id: uuid("id").defaultRandom().primaryKey(),
  photo: varchar({ length: 255 }).notNull(),
  photoPublicId: varchar({ length: 255 }).notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// PROJECTS==========================================================
export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }).notNull(),
  date: date({
    mode: "date",
  }).notNull(),
  isActive: boolean().notNull().default(true),
  photoUrl: varchar({ length: 255 }).notNull(),
  photoPublicId: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// PLEGES==========================================================
export const pledges = pgTable("pledges", {
  id: uuid("id").defaultRandom().primaryKey(),
  amount: integer().notNull(),
  message: varchar({ length: 255 }).notNull(),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  date: date({
    mode: "date",
  }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: uuid("id").defaultRandom().primaryKey(),
  body: varchar("body", { length: 500 }).notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull().default(5),
  isVerified: boolean("is_verified").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
