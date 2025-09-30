#!/bin/bash

declare -A REMOTE_URLS
declare -A REMOTE_USERS
declare -A REMOTE_PASS

function add_remote() {
  read -p "Remote name (e.g. origin, github): " name
  read -p "Remote URL (e.g. https://bitbucket.org/your-username/your-repo.git): " url
  read -p "Username for $name: " user
  read -s -p "Password/App Token for $name: " pass
  echo

  REMOTE_URLS[$name]=$url
  REMOTE_USERS[$name]=$user
  REMOTE_PASS[$name]=$pass

  git remote | grep -qx "$name" || git remote add "$name" "$url"
  echo "Saved and/or added remote '$name'."
}

function list_remotes() {
  echo "Configured remotes:"
  git remote -v
  for name in "${!REMOTE_URLS[@]}"; do
    echo "  [$name] ${REMOTE_URLS[$name]}"
  done
}

function push_current_branch() {
  branch=$(git rev-parse --abbrev-ref HEAD)
  echo "Which remote to push to? Enter remote name, 'all', or 'cancel'."
  read -p "Remote: " which

  case "$which" in
    all)
      for name in "${!REMOTE_URLS[@]}"; do
        url="${REMOTE_URLS[$name]}"
        user="${REMOTE_USERS[$name]}"
        pass="${REMOTE_PASS[$name]}"
        url_with_creds=$(echo "$url" | sed -E "s#https://#https://$user:$pass@#")
        echo "Pushing $branch to $name ..."
        git push "$url_with_creds" "$branch"
        unset pass
      done
      ;;
    cancel)
      echo "Push cancelled."
      ;;
    *)
      if [[ -n "${REMOTE_URLS[$which]}" ]]; then
        url="${REMOTE_URLS[$which]}"
        user="${REMOTE_USERS[$which]}"
        pass="${REMOTE_PASS[$which]}"
        url_with_creds=$(echo "$url" | sed -E "s#https://#https://$user:$pass@#")
        echo "Pushing $branch to $which ..."
        git push "$url_with_creds" "$branch"
        unset pass
      else
        echo "No such saved remote: $which"
      fi
      ;;
  esac
}

# --- MENU LOOP ---
while true; do
  echo
  echo "=== Git Multi-Remote Helper ==="
  echo "1. Add remote"
  echo "2. List remotes"
  echo "3. Push current branch"
  echo "4. Exit"
  read -p "Choose an option: " opt
  echo

  case "$opt" in
    1) add_remote ;;
    2) list_remotes ;;
    3) push_current_branch ;;
    4) exit 0 ;;
    *) echo "Invalid selection." ;;
  esac
done