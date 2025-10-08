
export const handler = async (event) => {
  const input = event.userName;

  console.log("Evento Cognito:", JSON.stringify(event));
  console.log("Autenticando usuário:", input);

  const isCpf = /^\d{11}$/.test(input);
  const isCnpj = /^\d{14}$/.test(input);

  if (isCpf || isCnpj) {
    console.log("Login detectado via CPF/CNPJ");
  }

  return event;
};
