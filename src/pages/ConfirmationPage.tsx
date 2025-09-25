import { useSelector } from "react-redux";

import { Box, Paper, Stack, Typography, Chip, Divider } from "@mui/material";

import type { RootState } from "../store";

export default function ConfirmationPage() {
  const data = useSelector((s: RootState) => s.form.lastSubmission);

  if (!data)
    return (
      <Box sx={{ p: 3 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5">No submission yet</Typography>
          <Typography sx={{ mt: 1 }} color="text.secondary">
            Go back to the form and submit one.
          </Typography>
        </Paper>
      </Box>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Submission Confirmation
        </Typography>
        <Stack spacing={1} divider={<Divider flexItem />}>
          <div>
            <b>Full Name:</b> {data.fullName}
          </div>
          <div>
            <b>Email Address:</b> {data.email}
          </div>
          <div>
            <b>Issue Type:</b> {data.issueType}
          </div>
          <div>
            <b>Tags:</b>{" "}
            {data.tags.length
              ? data.tags.map((t) => (
                  <Chip key={t} label={t} size="small" sx={{ mr: 0.5 }} />
                ))
              : "—"}
          </div>
          <div>
            <b>Steps to Reproduce:</b>
            <ol style={{ marginTop: 8 }}>
              {data.steps.map((s, i) => (
                <li key={i}>{s.description}</li>
              ))}
            </ol>
          </div>
        </Stack>
      </Paper>
    </Box>
  );
}
