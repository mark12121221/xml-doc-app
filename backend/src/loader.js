export async function loadRemoteXml(remoteUrl) {
  const r = await fetch(remoteUrl);
  if (!r.ok) throw new Error(`Failed to load XML: ${r.status}`);
  return await r.text();
}
