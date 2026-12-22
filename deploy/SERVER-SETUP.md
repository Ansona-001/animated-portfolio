# One-time setup for GitHub Actions deploys

The workflow in `.github/workflows/deploy.yml` builds the site on every push to `main` and uploads `dist/` to
`/var/www/portfolio-ansonaa` on the Contabo VPS. It uses its own SSH key that can only write to that folder.
Do **not** use your personal login key for this.

## 1. Create the deploy key (on your PC, Git Bash)

```sh
ssh-keygen -t ed25519 -N "" -C "portfolio-deploy" -f portfolio_deploy
```

This makes `portfolio_deploy` (private, goes into GitHub) and `portfolio_deploy.pub` (public, goes on the server).
Keep the private file out of the repo; delete it from your PC once it is stored in GitHub.

## 2. Install the public key on the server, locked to one folder

On the server:

```sh
sudo apt-get install -y rsync
which rrsync        # expect /usr/bin/rrsync; if empty try: ls /usr/share/doc/rsync/scripts/rrsync*
```

Append one line to `~/.ssh/authorized_keys` (replace `AAAA...` with the contents of `portfolio_deploy.pub`, keeping
only the key part, i.e. the second field):

```
command="rrsync /var/www/portfolio-ansonaa",restrict ssh-ed25519 AAAA... portfolio-deploy
```

`restrict` turns off shell, port forwarding and agent forwarding; `rrsync` limits rsync to that directory.
If `which rrsync` printed another path, use that full path in `command=`.
Check the folder is writable by the login user: `ls -ld /var/www/portfolio-ansonaa` (owner `ubuntu`).

## 3. GitHub secrets

Repo → Settings → Secrets and variables → Actions → New repository secret:

| Secret | Value |
|---|---|
| `DEPLOY_SSH_KEY` | the whole contents of the private file `portfolio_deploy` |
| `DEPLOY_KNOWN_HOSTS` | output of `ssh-keyscan -t ed25519 185.182.185.48` (compare its fingerprint with the server's: `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`) |
| `DEPLOY_HOST` | `185.182.185.48` |
| `DEPLOY_USER` | `ubuntu` |

## 4. Test

Repo → Actions → "Deploy portfolio" → Run workflow. It should finish green, and
`curl -sI https://portfolio.ansonaa.com/` should show a fresh `Last-Modified`/`Date`.

## Rotating or revoking

Delete the `portfolio-deploy` line from `~/.ssh/authorized_keys` on the server. Nothing else is affected.
