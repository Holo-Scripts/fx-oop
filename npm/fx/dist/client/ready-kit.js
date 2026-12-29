export const isReady = () => Boolean(NetworkIsPlayerActive(PlayerId()) && DoesEntityExist(PlayerPedId()));
export const weaponLoaded = (hash) => Boolean(HasWeaponAssetLoaded(hash));
