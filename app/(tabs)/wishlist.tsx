import React, { useEffect } from "react";
import { router } from "expo-router";

export default function WishlistTab() {
  useEffect(() => {
    // Redirect to the main wishlist screen
    router.replace("/wishlist");
  }, []);

  return null;
}
