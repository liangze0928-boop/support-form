import { useSelector } from "react-redux";

import {
  Stack,
  Typography,
  Chip,
  Divider,
  Container,
  Button,
} from "@mui/material";

import type { RootState } from "../store";
import FormCard from "../components/FormCard";

export default function ConfirmationPage() {
  const data = useSelector((s: RootState) => s.form.lastSubmission);

  if (!data)
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <FormCard>
          <Typography variant="h5">No submission yet</Typography>
          <Typography sx={{ mt: 1 }} color="text.secondary">
            Go back to the form and submit one.
          </Typography>
          <Button variant="contained" sx={{ mt: 3 }}>
            <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
              Back to Form
            </a>
          </Button>
        </FormCard>
      </Container>
    );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <FormCard>
        <Typography variant="h5" sx={{ mb: 6 }}>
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
      </FormCard>
    </Container>
  );
}
