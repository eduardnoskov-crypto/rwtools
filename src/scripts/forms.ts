/**
 * Обработка заявок с сайта.
 *
 * Сейчас используется заглушка: данные проходят валидацию и выводятся в консоль,
 * но никуда не отправляются. Для подключения реальной отправки достаточно
 * заменить реализацию функции `submitLead` (например, на POST-запрос к вашему
 * API, Formspree/FormSubmit или SMTP-обработчику на сервере).
 */

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  subject: string;
  page: string;
  submittedAt: string;
}

export async function submitLead(payload: LeadPayload): Promise<void> {
  // TODO: подключить реальную отправку заявок.
  // Пример:
  // const response = await fetch('https://example.ru/api/lead', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload),
  // });
  // if (!response.ok) throw new Error('Не удалось отправить заявку');
  console.info('[rwtools] Заявка (демо-режим, отправка не настроена):', payload);
  await new Promise((resolve) => setTimeout(resolve, 400));
}

export function initPhoneMasks(): void {
  const inputs = document.querySelectorAll<HTMLInputElement>('input[data-phone-mask]');

  inputs.forEach((input) => {
    if (input.dataset.maskReady === 'true') return;
    input.dataset.maskReady = 'true';

    input.addEventListener('input', () => {
      const digits = input.value.replace(/\D/g, '');
      if (!digits) {
        input.value = '';
        return;
      }
      input.value = formatPhone(digits);
    });

    input.addEventListener('focus', () => {
      if (!input.value) input.value = '+7 ';
    });

    input.addEventListener('blur', () => {
      if (input.value.replace(/\D/g, '').length <= 1) input.value = '';
    });
  });
}

function formatPhone(rawDigits: string): string {
  let digits = rawDigits;
  if (digits[0] === '8') digits = '7' + digits.slice(1);
  if (digits[0] !== '7') digits = '7' + digits;
  digits = digits.slice(0, 11);

  let out = '+7';
  if (digits.length > 1) out += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 5) out += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
  if (digits.length >= 10) out += `-${digits.slice(9, 11)}`;
  return out;
}

function phoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

function setFieldError(form: HTMLFormElement, name: string, hasError: boolean): void {
  const error = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  const field = form.elements.namedItem(name);
  if (error) error.classList.toggle('hidden', !hasError);
  if (field instanceof HTMLElement) {
    if (hasError) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
}

export function initLeadForms(): void {
  const forms = document.querySelectorAll<HTMLFormElement>('form[data-lead-form]');

  forms.forEach((form) => {
    if (form.dataset.formReady === 'true') return;
    form.dataset.formReady = 'true';

    // Снимаем ошибку при вводе
    form.addEventListener('input', (event) => {
      const target = event.target as HTMLInputElement | HTMLTextAreaElement | null;
      if (target?.name) setFieldError(form, target.name, false);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const name = String(data.get('name') ?? '').trim();
      const phone = String(data.get('phone') ?? '').trim();
      const email = String(data.get('email') ?? '').trim();
      const message = String(data.get('message') ?? '').trim();
      const website = String(data.get('website') ?? '').trim();
      const consent = data.get('consent') !== null;

      const emailField = form.elements.namedItem('email') as HTMLInputElement | null;
      const emailRequired = emailField?.required ?? false;

      const errors: Record<string, boolean> = {
        name: name.length < 2,
        phone: phoneDigits(phone).length !== 11,
        email: (emailRequired || email.length > 0) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email),
        consent: !consent,
      };

      Object.entries(errors).forEach(([field, hasError]) => setFieldError(form, field, hasError));

      const hasErrors = Object.values(errors).some(Boolean);
      const successEl = form.querySelector<HTMLElement>('[data-form-success]');
      const errorEl = form.querySelector<HTMLElement>('[data-form-error]');
      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');

      if (hasErrors) {
        const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      // Honeypot: бот заполнил скрытое поле — имитируем успех, ничего не отправляя
      if (website) {
        showSuccess(form, successEl, errorEl, 'Спасибо! Заявка отправлена.');
        return;
      }

      const payload: LeadPayload = {
        name,
        phone: formatPhone(phoneDigits(phone)),
        email: email || undefined,
        message: message || undefined,
        subject: String(data.get('subject') ?? 'Заявка с сайта'),
        page: window.location.href,
        submittedAt: new Date().toISOString(),
      };

      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.dataset.originalText = submitBtn.textContent ?? '';
          submitBtn.textContent = 'Отправляем…';
        }
        await submitLead(payload);
        showSuccess(
          form,
          successEl,
          errorEl,
          `Спасибо, ${name}! Заявка отправлена. Мы свяжемся с вами в течение рабочего дня.`,
        );
      } catch (error) {
        console.error('[rwtools] Ошибка отправки заявки:', error);
        if (errorEl) {
          errorEl.textContent =
            'Не удалось отправить заявку. Позвоните нам по телефону +7 (343) 228-34-51 или попробуйте ещё раз.';
          errorEl.classList.remove('hidden');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalText ?? 'Отправить заявку';
        }
      }
    });
  });
}

function showSuccess(
  form: HTMLFormElement,
  successEl: HTMLElement | null,
  errorEl: HTMLElement | null,
  text: string,
): void {
  errorEl?.classList.add('hidden');
  if (successEl) {
    successEl.textContent = text;
    successEl.classList.remove('hidden');
  }
  form.reset();
  form.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
  form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => el.classList.add('hidden'));
}
