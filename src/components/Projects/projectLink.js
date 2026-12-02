import { FaAppStoreIos, FaGithub } from 'react-icons/fa'

/**
 * Where a project card links to. Closed-source apps (like SmartThings) set `appStore`
 * instead of `github`, so the button points to the App Store.
 * Returns the icon *component* (not an element), so each card renders it with its own props,
 * the way you'd pass a type around in Swift and build the view later.
 */
export function projectLink(project) {
  if (project.appStore) {
    return { href: project.appStore, label: 'App Store', Icon: FaAppStoreIos }
  }
  return { href: project.github, label: 'GitHub', Icon: FaGithub }
}
