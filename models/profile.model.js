import { Schema, model } from "mongoose";

export const COMPANION_IDS = [
  "you",
  "meera",
  "dev",
  "sana",
  "kabir",
  "isha",
  "nisha",
  "farhan",
  "ishaan",
  "riya",
];

const pastWorkItemSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 100, required: true },
    link: { type: String, trim: true, maxlength: 300, default: "" },
  },
  { _id: false }
);

const profileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "Auth",
      required: true,
      unique: true,
      index: true,
    },

    fullName: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },

    college: {
      type: String,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },

    course: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    year: {
      type: String,
      trim: true,
      maxlength: 40,
      default: "",
    },

    bio: {
      type: String,
      maxlength: 300,
      default: "",
    },

    avatarUrl: {
      type: String,
      default: "/images/default.svg",
    },

    // Role chosen during onboarding
    role: {
      type: String,
      enum: ["FOUNDER", "JOINER", "BOTH"],
      default: null,
    },

    // Top-level skills for all roles
    skills: [{ type: String, trim: true, maxlength: 40 }],

    hoursPerWeek: {
      type: Number,
      min: 1,
      max: 80,
      default: null,
    },

    currentGoal: {
      type: String,
      trim: true,
      maxlength: 140,
      default: "",
    },

    pastWork: {
      type: [pastWorkItemSchema],
      default: [],
    },

    companion: {
      type: String,
      enum: [...COMPANION_IDS, null],
      default: null,
    },

    companionPromptSeen: {
      type: Boolean,
      default: false,
    },

    // Specific details based on role
    founderDetails: {
      startupName: { type: String, default: "" },
      stage: { type: String, default: "" },
    },

    joinerDetails: {
      skills: [{ type: String }], // kept readable for legacy EJS/data
      graduationYear: { type: Number },
    },

    // True once role + profile onboarding steps are done
    isOnboarded: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Profile = model("Profile", profileSchema);

export default Profile;
