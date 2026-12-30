import mongoose, { Schema, type Model } from "mongoose";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type M = Model<any>;
function define(name: string, schema: Schema): M {
  return (mongoose.models[name] as M) || mongoose.model(name, schema);
}
const T = { timestamps: true };
const ref = (to: string) => ({ type: Schema.Types.ObjectId, ref: to, required: true, index: true });

export const User = define(
  "User",
  new Schema(
    {
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      name: { type: String, required: true, trim: true, maxlength: 80 },
      passwordHash: { type: String, required: true, select: false },
      role: { type: String, enum: ["user", "editor", "admin"], default: "user", index: true },
      persona: { type: String, enum: ["expecting", "new_mother", "caregiver"], default: "expecting" },
      status: { type: String, enum: ["active", "suspended"], default: "active" },
      emailVerifiedAt: Date,
      verifyTokenHash: { type: String, select: false },
      verifyExpires: { type: Date, select: false },
      resetTokenHash: { type: String, select: false },
      resetExpires: { type: Date, select: false },
      language: { type: String, enum: ["en", "ne"], default: "en" },
      province: String,
      district: String,
      emailReminders: { type: Boolean, default: false },
      lastActiveAt: Date,
    },
    T,
  ),
);

export const PregnancyProfile = define(
  "PregnancyProfile",
  new Schema(
    {
      userId: { ...ref("User"), unique: true },
      lmp: String, // YYYY-MM-DD
      edd: String, // YYYY-MM-DD (calculated or provided)
      eddProvided: { type: Boolean, default: false },
      status: { type: String, enum: ["pregnant", "delivered", "ended"], default: "pregnant" },
      birthDate: String,
      babyName: { type: String, maxlength: 60 },
      diet: { type: String, enum: ["veg", "egg", "nonveg"], default: "veg" },
      firstPregnancy: Boolean,
    },
    T,
  ),
);

export const WeekOverride = define(
  "PregnancyWeekContent",
  new Schema({ week: { type: Number, unique: true, min: 1, max: 40 }, development: String, mother: String, milestone: String, updatedBy: Schema.Types.ObjectId }, T),
);

const refSchema = new Schema({ title: String, org: String, url: String }, { _id: false });
export const Article = define(
  "Article",
  (() => {
    const s = new Schema(
      {
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
        title: { type: String, required: true, maxlength: 200 },
        description: { type: String, required: true, maxlength: 400 },
        category: { type: String, required: true, index: true },
        tags: [String],
        body: { type: String, required: true },
        author: { type: String, default: "Pregnancy Guide Nepal editorial team" },
        reviewer: String,
        reviewStatus: { type: String, enum: ["pending", "reviewed"], default: "pending" },
        reviewedAt: Date,
        publishedAt: Date,
        status: { type: String, enum: ["draft", "published", "archived"], default: "draft", index: true },
        references: [refSchema],
        image: String,
        views: { type: Number, default: 0 },
      },
      T,
    );
    s.index({ title: "text", description: "text", body: "text", tags: "text" }, { weights: { title: 8, tags: 4, description: 3, body: 1 } });
    s.index({ status: 1, publishedAt: -1 });
    return s;
  })(),
);

export const Bookmark = define(
  "Bookmark",
  (() => {
    const s = new Schema({ userId: ref("User"), slug: { type: String, required: true } }, T);
    s.index({ userId: 1, slug: 1 }, { unique: true });
    return s;
  })(),
);

export const Appointment = define(
  "Appointment",
  (() => {
    const s = new Schema(
      {
        userId: ref("User"),
        type: { type: String, enum: ["antenatal", "ultrasound", "lab", "vaccination", "consultation", "postnatal", "other"], default: "antenatal" },
        title: { type: String, required: true, maxlength: 120 },
        date: { type: Date, required: true },
        facility: { type: String, maxlength: 160 },
        notes: { type: String, maxlength: 600 },
        status: { type: String, enum: ["scheduled", "completed"], default: "scheduled" },
        remindMinutes: { type: Number, default: 1440 }, // minutes before; 0 = none
        emailReminder: { type: Boolean, default: false },
        reminderSentAt: Date,
      },
      T,
    );
    s.index({ userId: 1, date: 1 });
    return s;
  })(),
);

export const Reminder = define(
  "Reminder",
  new Schema(
    {
      userId: ref("User"),
      title: { type: String, required: true, maxlength: 100 },
      kind: { type: String, enum: ["medication", "water", "checkup", "other"], default: "medication" },
      time: { type: String, required: true }, // HH:MM (Nepal time)
      notes: { type: String, maxlength: 200 },
      active: { type: Boolean, default: true },
    },
    T,
  ),
);

export const MealPlan = define(
  "MealPlan",
  (() => {
    const s = new Schema(
      {
        userId: ref("User"),
        date: { type: String, required: true },
        items: [{ slot: String, mealId: String, done: { type: Boolean, default: false }, _id: false }],
      },
      T,
    );
    s.index({ userId: 1, date: 1 }, { unique: true });
    return s;
  })(),
);

export const MoodEntry = define(
  "MoodEntry",
  (() => {
    const s = new Schema(
      {
        userId: ref("User"),
        mood: { type: String, required: true },
        intensity: { type: Number, min: 1, max: 5, default: 3 },
        factors: [String],
        note: String, // encrypted
        at: { type: Date, required: true },
        dayKey: { type: String, required: true },
      },
      T,
    );
    s.index({ userId: 1, at: -1 });
    return s;
  })(),
);

export const JournalEntry = define(
  "JournalEntry",
  (() => {
    const s = new Schema(
      {
        userId: ref("User"),
        title: String, // encrypted
        body: { type: String, required: true }, // encrypted
        mood: String,
        prompt: String,
        at: { type: Date, required: true },
        dayKey: { type: String, required: true },
      },
      T,
    );
    s.index({ userId: 1, at: -1 });
    return s;
  })(),
);

export const VaccinationRecord = define(
  "VaccinationRecord",
  (() => {
    const s = new Schema({ userId: ref("User"), key: { type: String, required: true }, givenOn: { type: String, required: true } }, T);
    s.index({ userId: 1, key: 1 }, { unique: true });
    return s;
  })(),
);

export const Facility = define(
  "HealthcareFacility",
  (() => {
    const s = new Schema(
      {
        name: { type: String, required: true, maxlength: 200 },
        type: { type: String, enum: ["maternity_hospital", "hospital", "gyn_clinic", "birthing_center", "laboratory", "maternal_service"], required: true, index: true },
        province: { type: String, index: true },
        district: { type: String, index: true },
        address: String,
        phone: String,
        website: String,
        services: [String],
        location: { type: { type: String, enum: ["Point"], default: "Point" }, coordinates: { type: [Number], required: true } },
        verified: { type: Boolean, default: false },
        verifiedAt: Date,
        verifiedBy: Schema.Types.ObjectId,
        status: { type: String, enum: ["active", "archived"], default: "active", index: true },
      },
      T,
    );
    s.index({ location: "2dsphere" });
    return s;
  })(),
);

export const CommunityPost = define(
  "CommunityPost",
  (() => {
    const s = new Schema(
      {
        userId: ref("User"),
        authorName: { type: String, required: true },
        category: { type: String, required: true, index: true },
        title: { type: String, required: true, maxlength: 160 },
        body: { type: String, required: true, maxlength: 4000 },
        status: { type: String, enum: ["visible", "hidden"], default: "visible", index: true },
        commentCount: { type: Number, default: 0 },
      },
      T,
    );
    s.index({ createdAt: -1 });
    return s;
  })(),
);

export const CommunityComment = define(
  "CommunityComment",
  new Schema(
    {
      postId: ref("CommunityPost"),
      userId: ref("User"),
      authorName: { type: String, required: true },
      body: { type: String, required: true, maxlength: 2000 },
      status: { type: String, enum: ["visible", "hidden"], default: "visible" },
    },
    T,
  ),
);

export const CommunityReport = define(
  "CommunityReport",
  new Schema(
    {
      targetType: { type: String, enum: ["post", "comment"], required: true },
      targetId: { type: Schema.Types.ObjectId, required: true },
      postId: Schema.Types.ObjectId,
      reporterId: ref("User"),
      reason: { type: String, required: true, maxlength: 400 },
      status: { type: String, enum: ["open", "resolved", "dismissed"], default: "open", index: true },
      resolvedBy: Schema.Types.ObjectId,
    },
    T,
  ),
);

export const AnalyticsEvent = define(
  "AnalyticsEvent",
  (() => {
    const s = new Schema({ type: { type: String, required: true }, key: String, at: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 400 } });
    s.index({ type: 1, key: 1 });
    s.index({ at: -1 });
    return s;
  })(),
);

export const RateLimit = define(
  "RateLimit",
  new Schema({ key: { type: String, unique: true }, count: Number, expiresAt: { type: Date, expires: 0 } }),
);

export const AuditLog = define(
  "AuditLog",
  new Schema({ actorId: Schema.Types.ObjectId, action: String, target: String, meta: Schema.Types.Mixed, at: { type: Date, default: Date.now, index: true } }),
);
