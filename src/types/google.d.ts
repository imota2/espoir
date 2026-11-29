// Minimal typings for the Google Identity Services API used by espoir.
// Google is loaded from https://accounts.google.com/gsi/client at runtime.

interface GsiCredentialResponse {
  credential?: string;
  select_by?: string;
  state?: string;
  error?: string;
}

interface GsiIdConfiguration {
  client_id: string;
  callback: (response: GsiCredentialResponse) => void;
  nonce?: string;
  ux_mode?: 'popup' | 'redirect';
  use_fedcm_for_button?: boolean;
  locale?: string;
  click_listener?: () => void;
}

interface GsiButtonConfiguration {
  type?: 'standard' | 'icon';
  theme?: 'outline' | 'filled_blue' | 'filled_black' | 'outline_dark';
  size?: 'large' | 'medium' | 'small';
  text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
  shape?: 'rectangular' | 'pill' | 'circle' | 'square';
  logo_alignment?: 'left' | 'center';
  width?: number;
  locale?: string;
}

interface Window {
  google?: {
    accounts: {
      id: {
        initialize: (configuration: GsiIdConfiguration) => void;
        renderButton: (parent: HTMLElement, configuration: GsiButtonConfiguration) => void;
        disableAutoSelect?: () => void;
        cancel?: () => void;
      };
    };
  };
}
