import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

/* ---------------- Better Auth tables (do not rename columns) ---------------- */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

/* ---------------- App tables ---------------- */

export const tournament = pgTable("tournament", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  game: text("game").notNull(),
  mode: text("mode").notNull().default("Squad"),
  entryFee: integer("entryFee").notNull().default(0),
  prizePool: integer("prizePool").notNull().default(0),
  totalSlots: integer("totalSlots").notNull().default(48),
  matchDate: timestamp("matchDate"),
  status: text("status").notNull().default("open"),
  rules: text("rules"),
  bannerUrl: text("bannerUrl"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const registration = pgTable("registration", {
  id: serial("id").primaryKey(),
  tournamentId: integer("tournamentId").notNull().default(1),
  teamName: text("teamName").notNull(),
  leaderName: text("leaderName").notNull(),
  gameId: text("gameId").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  player2: text("player2"),
  player3: text("player3"),
  player4: text("player4"),
  paymentMethod: text("paymentMethod").notNull().default("UPI"),
  paymentRef: text("paymentRef"),
  paymentStatus: text("paymentStatus").notNull().default("pending"),
  slotNumber: integer("slotNumber"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const pointEntry = pgTable("point_entry", {
  id: serial("id").primaryKey(),
  tournamentId: integer("tournamentId").notNull().default(1),
  teamName: text("teamName").notNull(),
  matchesPlayed: integer("matchesPlayed").notNull().default(0),
  wins: integer("wins").notNull().default(0),
  placePoints: integer("placePoints").notNull().default(0),
  kills: integer("kills").notNull().default(0),
  totalPoints: integer("totalPoints").notNull().default(0),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const highlight = pgTable("highlight", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  imageUrl: text("imageUrl"),
  videoUrl: text("videoUrl"),
  tournamentName: text("tournamentName"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})
