export type Vehicle = {
  id: string;
  make: string;
  model: string;
  variant?: string;
  year: number;
  mileage: number;
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Automatic";
  price: number;
  colour?: string;
  images: string[];
  featured?: boolean;
  status: "available" | "reserved" | "sold";
  description?: string;
};

/**
 * Live stock is managed by the client. Add vehicles here (or move this to the
 * database) and the /sales page renders the full inventory grid automatically.
 */
export const vehicles: Vehicle[] = [];

export const availableVehicles = (): Vehicle[] =>
  vehicles.filter((vehicle) => vehicle.status === "available");

export function formatPrice(price: number): string {
  return `£${price.toLocaleString("en-GB")}`;
}

export function formatMileage(mileage: number): string {
  return `${mileage.toLocaleString("en-GB")} miles`;
}
