const getIteam = () => {
  const data = JSON.parse(localStorage.getItem('install'));
  if (data) {
    return data;
  } else {
    return [];
  }
};

const setIteam = (app) => {
  const dataInstall = getIteam();
  const newData = JSON.stringify([...dataInstall, app]);
  localStorage.setItem('install', newData);
};

const removeItem = (app) => {
  const data = getIteam()
  const filtarData = data.filter( item => item.id !== app.id)
  const newData = JSON.stringify(filtarData)
  localStorage.setItem('install', newData)
};

export { getIteam, setIteam, removeItem };
