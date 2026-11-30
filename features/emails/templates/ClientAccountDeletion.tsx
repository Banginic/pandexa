import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import {
  container,
  copyright,
  description,
  divider,
  footer,
  heading,
  logoSection,
  main,
} from "../styles";
import { RegistrationEmailType } from "../types";
import { projectDetails } from "@/constants/project-details";

export function ClientAccountDeletion({ name }: RegistrationEmailType) {
  const baseUrl = process.env.BASE_URL!;
  return (
    <Html>
      <Head />

      <Preview>Account Deleted! {name}</Preview>

      <Body style={main}>
        <Container style={container}>
          <Section style={logoSection}>
            <Img
              src={`${baseUrl}/logo.png`}
              alt={projectDetails.projectName}
              width="70"
              height="50"
            />
          </Section>

          <Heading style={heading}>📩 Account Deleted!</Heading>

          <Text style={description}>
            Your account has been deleted from our website. You will not be able
            to login and access infomation.
          </Text>

          <Hr style={divider} />

          <Hr style={divider} />

          <Text style={footer}>
            This email was automatically generated from our website contact
            form.
          </Text>
          <Text style={footer}>{process.env.BASE_URL!}</Text>

          <Text style={copyright}>
            © {new Date().getFullYear()} {projectDetails.projectName}. All
            rights reserved.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
