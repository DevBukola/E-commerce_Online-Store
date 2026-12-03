import { useState } from "react";
import Container from "../../components/customs/Container";
import Button from "../../components/customs/Button";
import Input from "../../components/customs/Input";
import { usePageTitle } from "../../hooks/usePageTitle";
import { siteInfo } from "../../data/siteInfo";
import { validate } from "../../utilities/validation";
import styles from "./index.module.css";

const requiredFields = {
  name: "name",
  email: "email address",
  message: "message",
};

function ContactUs() {
  usePageTitle("Contact us");
  const [errors, setErrors] = useState({});
  const [sentTo, setSentTo] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    const foundErrors = validate(values, requiredFields);
    setErrors(foundErrors);

    const firstInvalid = Object.keys(requiredFields).find((name) => foundErrors[name]);
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    // There is no server yet, so nothing is actually sent. Values will be sent to the API later to make it real.
    setSentTo(values.email);
  }

  function handleInput(event) {
    const { name } = event.target;
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  return (
    <Container>
      <div className={styles.page}>
        <h1>Contact us</h1>

        <div className={styles.layout}>
          <div className={styles.details}>
            <p>Questions about an order or a product? Send us a message.</p>
            <dl>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
              </dd>
              <dt>Opening hours</dt>
              <dd>{siteInfo.openingHours}</dd>
            </dl>
          </div>

          {sentTo ? (
            <div className={styles.sent} role="status">
              <h2>Message sent</h2>
              <p>
                Thank you. We’ll reply to <strong>{sentTo}</strong>.
              </p>
              <Button variant="outline" onClick={() => setSentTo(null)}>
                Send another message
              </Button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} onInput={handleInput} noValidate>
              <Input label="Name" name="name" autoComplete="name" error={errors.name} />
              <Input
                label="Email address"
                name="email"
                type="email"
                autoComplete="email"
                error={errors.email}
              />
              <Input label="Message" name="message" multiline error={errors.message} />
              <Button type="submit">Send message</Button>
            </form>
          )}
        </div>
      </div>
    </Container>
  );
}

export default ContactUs;
