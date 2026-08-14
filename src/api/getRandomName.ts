import axios from "axios";

export async function getRandomName(): Promise<string> {
  const { data } = await axios<{ FirstName: string }>(
    'https://api.randomdatatools.ru/?unescaped=false&params=FirstName'
  );

  return data.FirstName;
}
