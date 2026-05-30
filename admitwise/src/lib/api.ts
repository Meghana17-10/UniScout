import { colleges } from "../data/colleges";

export async function getColleges() {
  return colleges;
}
export async function getCollegeById(id: number) {
  return colleges.find((college) => college.id === id);
}