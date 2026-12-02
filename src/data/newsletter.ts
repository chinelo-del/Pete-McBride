/** Verbatim from https://petemcbride.com/ — the existing Mailchimp embed. */
import { photos } from './photos';

interface Field {
  name: string;
  id: string;
  label: string;
  type: 'email' | 'text';
  required: boolean;
  autocomplete: 'email' | 'given-name' | 'family-name';
}

export const newsletter = {
  label: "JOIN PETE'S NEWSLETTER",
  heading: 'Get the Password',
  body: 'Subscribers get the password to stream Into The Canyon, plus news on new films, books, prints and speaking events',
  formTitle: 'Into the Canyon - Film Access',
  requiredNote: 'indicates required',
  photo: photos.stars,
  /** Existing Mailchimp form (us8). The in-page request uses the same form's /post-json endpoint. */
  action: 'https://petemcbride.us8.list-manage.com/subscribe/post?u=1b079b9c14e00e17c4ac32e79&id=97af726063&f_id=00e8cfe2f0',
  /** Mailchimp's hosted signup page for the same list — the fallback if the in-page request fails. */
  hosted: 'https://petemcbride.us8.list-manage.com/subscribe?u=1b079b9c14e00e17c4ac32e79&id=97af726063',
  honeypot: 'b_1b079b9c14e00e17c4ac32e79_97af726063',
  tags: '5438987',
  fields: <Field[]>[
    { name: 'EMAIL', id: 'mce-EMAIL', label: 'Email Address', type: 'email', required: true, autocomplete: 'email' },
    { name: 'FNAME', id: 'mce-FNAME', label: 'First Name', type: 'text', required: false, autocomplete: 'given-name' },
    { name: 'LNAME', id: 'mce-LNAME', label: 'Last Name', type: 'text', required: false, autocomplete: 'family-name' },
  ],
  submit: 'Subscribe',
};
