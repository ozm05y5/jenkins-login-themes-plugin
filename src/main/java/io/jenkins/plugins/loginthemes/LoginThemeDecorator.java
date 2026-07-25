package io.jenkins.plugins.loginthemes;

import edu.umd.cs.findbugs.annotations.NonNull;
import hudson.Extension;
import hudson.util.ListBoxModel;
import jenkins.appearance.AppearanceCategory;
import jenkins.model.GlobalConfigurationCategory;
import jenkins.model.SimplePageDecorator;
import net.sf.json.JSONObject;
import org.kohsuke.stapler.DataBoundSetter;
import org.kohsuke.stapler.StaplerRequest2;

@Extension
public class LoginThemeDecorator extends SimplePageDecorator {

    /*
     * Selected theme.
     *
     * Current options:
     * - default
     * - dracula
     */
    private String theme = "default";

    /*
     * Selected login page layout.
     *
     * Current options:
     * - horizontal
     * - vertical
     */
    private String layout = "horizontal";


    public LoginThemeDecorator() {
        load();
    }


    /* =====================================================
       THEME
       ===================================================== */

    public String getTheme() {
        return theme;
    }

    @DataBoundSetter
    public void setTheme(String theme) {
        this.theme = theme;
    }

    public boolean isDraculaTheme() {
        return "dracula".equals(theme);
    }

    public ListBoxModel doFillThemeItems() {
        ListBoxModel items = new ListBoxModel();

        items.add("Default", "default");
        items.add("Dracula", "dracula");

        return items;
    }


    /* =====================================================
       LAYOUT
       ===================================================== */

    public String getLayout() {
        return layout;
    }

    @DataBoundSetter
    public void setLayout(String layout) {
        this.layout = layout;
    }

    public boolean isHorizontalLayout() {
        return "horizontal".equals(layout);
    }

    public boolean isVerticalLayout() {
        return "vertical".equals(layout);
    }

    public ListBoxModel doFillLayoutItems() {
        ListBoxModel items = new ListBoxModel();

        items.add("Horizontal", "horizontal");
        items.add("Vertical", "vertical");

        return items;
    }


    /* =====================================================
       JENKINS APPEARANCE
       ===================================================== */

    @NonNull
    @Override
    public String getDisplayName() {
        return "Login Themes";
    }

    @NonNull
    @Override
    public GlobalConfigurationCategory getCategory() {
        return GlobalConfigurationCategory.get(AppearanceCategory.class);
    }


    /* =====================================================
       SAVE CONFIGURATION
       ===================================================== */

    @Override
    public boolean configure(StaplerRequest2 req, JSONObject json)
            throws FormException {

        req.bindJSON(this, json);
        save();

        return true;
    }
}