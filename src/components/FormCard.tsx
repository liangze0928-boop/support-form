import { Paper, type PaperProps } from "@mui/material";
import React from "react";

const FormCard = React.forwardRef<HTMLDivElement, PaperProps>(
  ({ children, ...props }, ref) => (
    <Paper
      sx={(t) => ({
        mx: "auto",
        borderRadius: { xs: 0, sm: 2 },
        p: { xs: 2, md: 3 },
        border: `2px solid ${t.palette.divider}`,
        "&:hover": { boxShadow: t.shadows[10] },
        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: `${t.shadows[10]}, 0 0 0 4px ${t.palette.primary.main}22`,
        },
      })}
      ref={ref}
      {...props}
    >
      {children}
    </Paper>
  )
);

FormCard.displayName = "FormCard";

export default FormCard;
