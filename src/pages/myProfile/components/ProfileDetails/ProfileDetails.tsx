import { useState, type SubmitEvent } from "react";
import { isAxiosError } from "axios";
import type { IUser } from "../../../../types/user-types";
import { useUpdateUser } from "../../../../features/auth/useAuthMutations";
import { toast } from 'react-toastify';
import "./ProfileDetails.scss";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State or region", autoComplete: "address-level1" },
  { name: "postalcode", label: "Postal code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name" },
] as const;

type EditableField = (typeof fields)[number]["name"];
type ProfileDraft = Pick<IUser, EditableField>;

const getDraft = (user: IUser): ProfileDraft => ({
  name: user.name,
  email: user.email,
  phone: user.phone,
  address: user.address,
  city: user.city,
  state: user.state,
  postalcode: user.postalcode,
  country: user.country,
});

const ProfileDetails = ({ user }: { user: IUser }) => {
  const [formData, setFormData] = useState<ProfileDraft>(() => getDraft(user));
  const { mutate, reset, isPending, isSuccess, isError, error } = useUpdateUser();
  const hasChanges = fields.some(({ name }) => formData[name] !== user[name]);

  const handleChange = (name: EditableField, value: string) => {
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (isSuccess || isError) reset();
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending || !hasChanges) return;

    mutate({ ...user, ...formData }, {
      onSuccess: (updatedUser) => {
        setFormData(getDraft(updatedUser));
        toast.success(`Profile updated successfully.`);
      },
      onError: (error) => {
        toast.error(error?.message || "Failed to update profile.");
      }
    });
  };

  const handleDiscard = () => {
    setFormData(getDraft(user));
    reset();
  };

  const errorMessage =
    (isAxiosError<{ message?: string }>(error) && error.response?.data?.message) ||
    error?.message ||
    "Please try again.";

  return (
    <form className="profile-details-container" onSubmit={handleSubmit} aria-busy={isPending}>
      <header className="profile-details-header">
        <p className="profile-details-eyebrow">YOUR ACCOUNT</p>
        <h1 className="profile-details-title">Personal details</h1>
        <p className="profile-details-subtitle">
          Keep your contact and delivery details up to date.
        </p>
      </header>

      <fieldset className="profile-details-fields" disabled={isPending}>
        <legend className="profile-details-section-title">Contact and delivery</legend>
        <div className="profile-details-grid">
          {fields.map((field) => (
            <div className="profile-details-field" key={field.name}>
              <label htmlFor={`profile-${field.name}`}>{field.label}</label>
              <input
                id={`profile-${field.name}`}
                name={field.name}
                type={"type" in field ? field.type : "text"}
                value={formData[field.name]}
                onChange={(event) => handleChange(field.name, event.target.value)}
                autoComplete={field.autoComplete}
              />
            </div>
          ))}
          <div className="profile-details-field">
            <label htmlFor="profile-role">Account role</label>
            <input id="profile-role" value={user.role} readOnly aria-describedby="profile-role-help" />
            <span className="profile-details-hint" id="profile-role-help">
              Your account role cannot be changed here.
            </span>
          </div>
        </div>
      </fieldset>

      {isSuccess && <p className="profile-details-message profile-details-message--success" role="status">Profile updated successfully.</p>}
      {isError && <p className="profile-details-message profile-details-message--error" role="alert">Could not update your profile. {errorMessage}</p>}

      <div className="profile-details-actions">
        <p className="profile-details-hint">
          {isPending ? "Saving your changes..." : hasChanges ? "You have unsaved changes." : "Your profile is up to date."}
        </p>
        <div className="profile-details-buttons">
          <button type="button" className="profile-details-discard" onClick={handleDiscard} disabled={isPending || !hasChanges}>
            Discard changes
          </button>
          <button type="submit" className="profile-details-save" disabled={isPending || !hasChanges}>
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ProfileDetails;
