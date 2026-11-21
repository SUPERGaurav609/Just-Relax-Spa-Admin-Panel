import React from "react";
import {
  Box,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  Stack,
  SimpleGrid,
} from "@chakra-ui/react";

export function TableSkeleton({ rows = 5 }) {
  return (
    <Box className="w-full bg-white rounded-2xl border border-spa-border p-5 space-y-4 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-spa-border/60">
        <Skeleton height="36px" width="280px" borderRadius="12px" />
        <div className="flex gap-2">
          <Skeleton height="36px" width="120px" borderRadius="12px" />
          <Skeleton height="36px" width="120px" borderRadius="12px" />
        </div>
      </div>
      <Stack spacing={4}>
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between py-2 border-b border-spa-border/30 last:border-0">
            <div className="flex items-center gap-3">
              <SkeletonCircle size="10" />
              <div className="space-y-1">
                <Skeleton height="14px" width="160px" borderRadius="6px" />
                <Skeleton height="12px" width="100px" borderRadius="6px" />
              </div>
            </div>
            <Skeleton height="16px" width="140px" borderRadius="6px" />
            <Skeleton height="16px" width="120px" borderRadius="6px" />
            <Skeleton height="26px" width="90px" borderRadius="12px" />
            <Skeleton height="32px" width="80px" borderRadius="8px" />
          </div>
        ))}
      </Stack>
    </Box>
  );
}

export function StatsSkeleton() {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={5}>
      {Array.from({ length: 4 }).map((_, idx) => (
        <Box key={idx} className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <Skeleton height="14px" width="100px" borderRadius="6px" />
            <SkeletonCircle size="8" />
          </div>
          <Skeleton height="32px" width="80px" borderRadius="8px" />
          <Skeleton height="12px" width="120px" borderRadius="6px" />
        </Box>
      ))}
    </SimpleGrid>
  );
}

export function ChartSkeleton() {
  return (
    <Box className="bg-[#FCFBF8] border border-[#e8dfd1] rounded-2xl p-6 space-y-4 shadow-sm h-[380px] flex flex-col justify-between">
      <div className="space-y-2">
        <Skeleton height="20px" width="220px" borderRadius="6px" />
        <Skeleton height="14px" width="140px" borderRadius="6px" />
      </div>
      <div className="flex items-end gap-4 h-48 px-4">
        {[40, 75, 55, 90, 65, 80, 50].map((h, i) => (
          <Skeleton key={i} height={`${h}%`} width="100%" borderRadius="8px" />
        ))}
      </div>
      <Skeleton height="14px" width="180px" borderRadius="6px" />
    </Box>
  );
}
