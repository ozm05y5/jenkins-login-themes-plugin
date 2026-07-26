# Jenkins Login Themes Plugin

Plug-and-play login themes designed to complement popular Jenkins UI themes.

The goal is simple:

> **Install the plugin, choose a login theme, apply it, and you're done.**

No custom CSS, HTML, JavaScript, external image hosting, or CDN configuration required.

---

## Development

### Requirements

* JDK 21
* Maven
* IntelliJ IDEA or another Java IDE
* Git

Development has currently been tested with:

* Windows
* Eclipse Temurin JDK 21
* IntelliJ IDEA
* IntelliJ bundled Maven
* Jenkins 2.555.3

---

## Running Jenkins Locally

Start the Jenkins development instance with:

```bash
mvn hpi:run
```

When using IntelliJ's bundled Maven, run the Maven goal:

```text
hpi:run
```

The development Jenkins instance is available at:

```text
http://localhost:8080/jenkins/
```

The development Jenkins home is created under:

```text
work/
```

Do **not** commit this directory.

---

## Build

Run:

```bash
mvn clean verify
```

A successful build produces the Jenkins plugin artifacts under:

```text
target/
```

This includes the `.hpi` plugin package.

---

# Development Notes & Troubleshooting

This section documents issues encountered while bootstrapping the plugin and the solutions used to resolve them.

---

## 1. Outdated Jenkins Plugin Archetype

An old Jenkins Maven archetype generated a POM using:

```xml
<parent>
    <groupId>org.jenkins-ci.plugins</groupId>
    <artifactId>plugin</artifactId>
    <version>2.33</version>
</parent>

<properties>
    <jenkins.version>2.7.3</jenkins.version>
</properties>
```

This configuration is extremely outdated and should not be used for new Jenkins plugin development.

The project was migrated to the modern Jenkins plugin parent and a current Jenkins baseline.

### Current Configuration

```xml
<parent>
    <groupId>org.jenkins-ci.plugins</groupId>
    <artifactId>plugin</artifactId>
    <version>6.2211.v27f680c93c53</version>
    <relativePath/>
</parent>

<properties>
    <jenkins.version>2.555.3</jenkins.version>
</properties>
```

---

## 2. Java 21 HPI Validation Failure

During the initial build, Maven failed with:

```text
Unknown Java specification version for class version: 65
```

The stack trace showed calls involving:

```text
io.jenkins.lib.versionnumber.JavaSpecificationVersion
    .fromClassVersion()

org.jenkinsci.maven.plugins.hpi.AbstractJenkinsMojo
    .getMinimumJavaVersion()

org.jenkinsci.maven.plugins.hpi.ValidateMojo
    .execute()
```

Java class version `65` corresponds to **Java 21**.

### Cause

The older Jenkins plugin parent pulled an older Maven HPI plugin/tooling dependency that could not correctly process Java 21 bytecode.

### Fix

Upgrade the Jenkins plugin parent.

The project moved from:

```text
org.jenkins-ci.plugins:plugin:5.22
```

to:

```text
org.jenkins-ci.plugins:plugin:6.2211.v27f680c93c53
```

This upgraded the Maven HPI tooling and resolved the Java 21 validation failure.

> **Note:** Do not solve this by downgrading the project JDK when using a Jenkins baseline that expects Java 21.

---

## 3. Maven HPI Plugin Repository Cache Issue

Maven initially reported:

```text
The POM for org.jenkins-ci.tools:maven-hpi-plugin is missing
```

Maven also indicated that the artifact had been cached from a repository that was unavailable in the current build context.

### Fix

The affected local Maven cache entry was removed:

```powershell
Remove-Item -Recurse -Force `
  "$env:USERPROFILE\.m2\repository\org\jenkins-ci\tools\maven-hpi-plugin"
```

The Jenkins Maven repository was configured, allowing Maven to download a fresh copy of the HPI plugin from:

```text
https://repo.jenkins-ci.org/public/
```

> **Note:** Do not delete the entire Maven `.m2` repository for this problem. Remove only the affected artifact.

---

## 4. Missing `index.jelly`

After fixing Java/HPI compatibility, HPI packaging failed with:

```text
Missing target\classes\index.jelly
```

Modern Jenkins plugin tooling expects the plugin description to be provided through:

```text
src/main/resources/index.jelly
```

The POM `<description>` element was removed and the following file was created:

```text
src/main/resources/index.jelly
```

Example:

```xml
<?jelly escape-by-default='true'?>

<div>
    Plug-and-play login themes designed to complement popular Jenkins UI themes.
</div>
```

After adding the resource, HPI packaging proceeded normally.

---

## 5. Port 8080 Already in Use

Running:

```bash
mvn hpi:run
```

may fail with:

```text
Failed to bind to localhost/127.0.0.1:8080
java.net.BindException: Address already in use
```

### Find the Process Using Port 8080

On Windows:

```powershell
netstat -ano | findstr :8080
```

Then inspect the PID:

```powershell
tasklist /FI "PID eq <PID>"
```

If appropriate, terminate the process:

```powershell
taskkill /PID <PID> /F
```

Alternatively, run the Jenkins development instance on another port.

---

## 6. Successful Development Startup

A successful `hpi:run` startup eventually reports:

```text
Jenkins is fully up and running
```

The development server can then be accessed at:

```text
http://localhost:8080/jenkins/
```

---

# Project Roadmap

## Phase 1 — Plugin Foundation

* [x] Bootstrap Jenkins plugin project
* [x] Configure Java 21
* [x] Configure modern Jenkins plugin parent
* [x] Build with Maven HPI tooling
* [x] Run Jenkins development instance

## Phase 2 — Core Plugin

* [ ] Implement login-page extension
* [ ] Implement theme configuration
* [ ] Implement theme registry
* [ ] Implement theme selection and application

## Phase 3 — Built-in Themes

* [ ] Default Jenkins login theme
* [ ] Gruvbox login theme
* [ ] Nord login theme
* [ ] Solarized login theme
* [ ] Bundle SVG branding assets

## Phase 4 — Quality

* [ ] Add automated tests
* [ ] Add plugin configuration tests
* [ ] Add login-page rendering tests
* [ ] Add screenshots
* [ ] Verify clean installation on Jenkins

## Phase 5 — Release

* [ ] Finalise plugin metadata
* [ ] Prepare documentation
* [ ] Prepare Jenkins community release
* [ ] Publish initial release

---

## Current Status

The plugin development environment is operational.

```text
JDK 21
   │
   ▼
Maven
   │
   ▼
Jenkins Plugin Parent
   │
   ▼
Maven HPI Plugin
   │
   ├──► mvn clean verify
   │         │
   │         └──► target/*.hpi
   │
   └──► mvn hpi:run
             │
             ▼
      Local Jenkins Instance
             │
             ▼
http://localhost:8080/jenkins/
```

The next development milestone is implementing the **login-page extension mechanism** and establishing the theme architecture.

**for /f "tokens=5" %a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do taskkill /F /PID %a**