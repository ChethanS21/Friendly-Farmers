import mongoose from "mongoose";
import bcrypt from "bcrypt";

const farmerSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

farmerSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const Farmer = mongoose.model("Farmer", farmerSchema);
export default Farmer; // ✅ Export as ES module
