import "server-only";

import { createClient } from "./server";

const ALLOWED_ROLES = ["owner", "admin", "dealer", "staff"] as const;

export type DealershipRole = (typeof ALLOWED_ROLES)[number];

export type DealershipContextResult =
  | { status: "unauthenticated" }
  | { status: "no_membership"; userId: string }
  | {
      status: "multiple_memberships";
      userId: string;
      memberships: {
        id: string;
        dealershipId: string;
        role: DealershipRole;
      }[];
    }
  | {
      status: "ready";
      user: { id: string; email: string | null };
      membershipId: string;
      dealership: {
        id: string;
        name: string;
        location: string | null;
      };
      role: DealershipRole;
    }
  | { status: "error"; message: string };

function isDealershipRole(role: string): role is DealershipRole {
  return ALLOWED_ROLES.includes(role as DealershipRole);
}

export async function getDealershipContext(): Promise<DealershipContextResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    return { status: "error", message: "Could not verify the signed-in user." };
  }

  if (!user) {
    return { status: "unauthenticated" };
  }

  const { data: memberships, error: membershipError } = await supabase
    .from("dealership_members")
    .select("id, dealership_id, role")
    .eq("user_id", user.id);

  if (membershipError) {
    return { status: "error", message: "Could not retrieve dealership membership." };
  }

  if (!memberships || memberships.length === 0) {
    return { status: "no_membership", userId: user.id };
  }

 
  const validMemberships = memberships.map((membership) => {
    if (!isDealershipRole(membership.role)) return null;

    return {
      id: membership.id,
      dealershipId: membership.dealership_id,
      role: membership.role,
    };
  });

  if (validMemberships.some((membership) => membership === null)) {
    return {
      status: "error",
      message: "A dealership membership has an unrecognized role.",
    };
  }

  const confirmedMemberships = validMemberships.filter(
    (membership): membership is NonNullable<typeof membership> =>
      membership !== null
  );

  if (confirmedMemberships.length > 1) {
    return {
      status: "multiple_memberships",
      userId: user.id,
      memberships: confirmedMemberships,
    };
  }

  const membership = confirmedMemberships[0]!;


  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select("id, name, location")
    .eq("id", membership.dealershipId)
    .maybeSingle();

  if (dealershipError || !dealership) {
    return {
      status: "error",
      message: "Could not retrieve the dealership workspace.",
    };
  }

  return {
    status: "ready",
    user: {
      id: user.id,
      email: user.email ?? null,
    },
    membershipId: membership.id,
    dealership: {
      id: dealership.id,
      name: dealership.name,
      location: dealership.location,
    },
    role: membership.role,
  };
}
