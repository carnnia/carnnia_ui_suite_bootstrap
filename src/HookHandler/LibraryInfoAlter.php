<?php

declare(strict_types=1);

namespace Drupal\carnnia_ui_suite_bootstrap\HookHandler;

use Drupal\Component\Utility\NestedArray;

/**
 * Alter libraries.
 */
class LibraryInfoAlter {

  public const string FRAMEWORK_CSS_LIBRARY = 'carnnia_ui_suite_bootstrap/framework';

  public const array DEPENDENCIES_MAPPING = [
    'components.ui_suite_bootstrap--accordion' => [
      'carnnia_ui_suite_bootstrap/component_accordion',
    ],
    'components.ui_suite_bootstrap--accordion_item' => [
      'carnnia_ui_suite_bootstrap/component_accordion',
    ],
    'components.ui_suite_bootstrap--alert' => [
      'carnnia_ui_suite_bootstrap/component_alert',
    ],
    'components.ui_suite_bootstrap--badge' => [
      'carnnia_ui_suite_bootstrap/component_badge',
    ],
    'components.ui_suite_bootstrap--breadcrumb' => [
      'carnnia_ui_suite_bootstrap/component_breadcrumb',
    ],
    'components.ui_suite_bootstrap--button_group' => [
      'carnnia_ui_suite_bootstrap/component_button_group',
    ],
    'components.ui_suite_bootstrap--button_toolbar' => [
      'carnnia_ui_suite_bootstrap/component_button_group',
    ],
    'components.ui_suite_bootstrap--card' => [
      'carnnia_ui_suite_bootstrap/component_card',
    ],
    'components.ui_suite_bootstrap--card_body' => [
      'carnnia_ui_suite_bootstrap/component_card',
    ],
    'components.ui_suite_bootstrap--card_group' => [
      'carnnia_ui_suite_bootstrap/component_card',
    ],
    'components.ui_suite_bootstrap--card_overlay' => [
      'carnnia_ui_suite_bootstrap/component_card',
    ],
    'components.ui_suite_bootstrap--carousel' => [
      'carnnia_ui_suite_bootstrap/component_carousel',
    ],
    'components.ui_suite_bootstrap--carousel_item' => [
      'carnnia_ui_suite_bootstrap/component_carousel',
    ],
    'components.ui_suite_bootstrap--close_button' => [
      'carnnia_ui_suite_bootstrap/component_close_button',
    ],
    'components.ui_suite_bootstrap--dropdown' => [
      'carnnia_ui_suite_bootstrap/component_dropdown',
      'carnnia_ui_suite_bootstrap/component_button_group',
    ],
    'components.ui_suite_bootstrap--list_group' => [
      'carnnia_ui_suite_bootstrap/component_list_group',
    ],
    'components.ui_suite_bootstrap--list_group_item' => [
      'carnnia_ui_suite_bootstrap/component_list_group',
    ],
    'components.ui_suite_bootstrap--modal' => [
      'carnnia_ui_suite_bootstrap/component_modal',
    ],
    'components.ui_suite_bootstrap--nav' => [
      'carnnia_ui_suite_bootstrap/component_nav',
    ],
    'components.ui_suite_bootstrap--navbar' => [
      'carnnia_ui_suite_bootstrap/component_navbar',
    ],
    'components.ui_suite_bootstrap--navbar_nav' => [
      'carnnia_ui_suite_bootstrap/component_navbar',
    ],
    'components.ui_suite_bootstrap--offcanvas' => [
      'carnnia_ui_suite_bootstrap/component_offcanvas',
    ],
    'components.ui_suite_bootstrap--pagination' => [
      'carnnia_ui_suite_bootstrap/component_pagination',
    ],
    'components.ui_suite_bootstrap--progress' => [
      'carnnia_ui_suite_bootstrap/component_progress',
    ],
    'components.ui_suite_bootstrap--progress_stacked' => [
      'carnnia_ui_suite_bootstrap/component_progress',
    ],
    'components.ui_suite_bootstrap--spinner' => [
      'carnnia_ui_suite_bootstrap/component_spinner',
    ],
    'components.ui_suite_bootstrap--table' => [
      'carnnia_ui_suite_bootstrap/component_table',
    ],
    'components.ui_suite_bootstrap--table_cell' => [
      'carnnia_ui_suite_bootstrap/component_table',
    ],
    'components.ui_suite_bootstrap--table_row' => [
      'carnnia_ui_suite_bootstrap/component_table',
    ],
    'components.ui_suite_bootstrap--toast' => [
      'carnnia_ui_suite_bootstrap/component_toast',
    ],
    'components.ui_suite_bootstrap--toast_container' => [
      'carnnia_ui_suite_bootstrap/component_toast',
    ],
  ];

  /**
   * Alter libraries.
   *
   * @param array $libraries
   *   An associative array of libraries, passed by reference.
   * @param string $extension
   *   Can either be 'core' or the machine name of the extension that registered
   *   the libraries.
   */
  public function alter(array &$libraries, string $extension): void {
    if ($extension != 'core') {
      return;
    }

    $css_library = \theme_get_setting('library.css_loading') ?? '';
    // Attach dynamically to components the split CSS.
    if ($css_library != static::FRAMEWORK_CSS_LIBRARY) {
      return;
    }

    foreach (static::DEPENDENCIES_MAPPING as $library => $dependencies) {
      if (!isset($libraries[$library]) || !\is_array($libraries[$library])) {
        continue;
      }

      $libraries[$library] = NestedArray::mergeDeepArray([$libraries[$library], ['dependencies' => $dependencies]]);
    }
  }

}
